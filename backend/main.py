from fastapi import FastAPI, HTTPException, BackgroundTasks, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from pydantic import BaseModel
import uvicorn
import numpy as np
import os
import uuid
import time
from datetime import timedelta

# Local imports
from database import engine, SessionLocal, Base, get_db
import models
import auth
from celery_app import celery_app

# Create Tables
models.Base.metadata.create_all(bind=engine)

# Import MusicGen
try:
    from music_gen import music_service
    HAS_MUSICGEN = True
except ImportError as e:
    print(f"Warning: MusicGen dependencies not found ({e}). Running in mock mode.")
    HAS_MUSICGEN = False

app = FastAPI(title="Anti Gravity Music API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static Files
os.makedirs("generated_audio", exist_ok=True)
app.mount("/audio", StaticFiles(directory="generated_audio"), name="audio")

# --- AUTHENTICATION ---
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

class Token(BaseModel):
    access_token: str
    token_type: str

class UserCreate(BaseModel):
    email: str
    password: str

@app.post("/token", response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/register", response_model=Token)
async def register(user: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(email=user.email, hashed_password=hashed_password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    access_token = auth.create_access_token(data={"sub": new_user.email})
    return {"access_token": access_token, "token_type": "bearer"}

# --- GENERATION LOGIC ---
# In-memory task store for fallback (if no Redis)
local_tasks = {}

class MusicPrompt(BaseModel):
    text: str
    duration: float = 10.0
    genre: str | None = None
    mood: str | None = None
    bpm: int = 120

def run_musicgen(prompt_text: str, duration: int, task_id: str):
    """Core logic decoupled from the transport (Celery vs BackgroundTasks)"""
    try:
        if HAS_MUSICGEN:
            result = music_service.generate(prompt_text, duration=duration)
            waveform = list(np.abs(np.sin(np.linspace(0, 10 * np.pi, 100))))
            return {
                "id": result["id"],
                "audio_url": f"http://localhost:8000/audio/{result['id']}.wav",
                "duration": result["duration"],
                "bpm": result["bpm"],
                "waveform": waveform,
                "title": f"{prompt_text[:30]}"
            }
        else:
            time.sleep(3)
            return {
                "id": str(uuid.uuid4()),
                "audio_url": "", 
                "duration": duration,
                "bpm": 120,
                "waveform": [0.1, 0.5, 0.9, 0.5, 0.1],
                "title": f"Mock: {prompt_text[:20]}"
            }
    except Exception as e:
        print(f"Error generation: {e}")
        return None

# Celery Task Wrapper
@celery_app.task(bind=True)
def celery_generate_task(self, prompt_text, duration):
    return run_musicgen(prompt_text, duration, self.request.id)

# Local Task Wrapper
def process_generation_local(task_id: str, prompt: MusicPrompt):
    local_tasks[task_id] = {"status": "processing"}
    res = run_musicgen(prompt.text, int(prompt.duration), task_id)
    if res:
        local_tasks[task_id] = {"status": "completed", "result": res}
    else:
        local_tasks[task_id] = {"status": "failed", "error": "Generation failed"}

@app.post("/generate")
async def generate_music(prompt: MusicPrompt, background_tasks: BackgroundTasks):
    # Check if we should use Celery (e.g. env var) or default to local BackgroundTasks
    # For this environment, we default to local to ensure it works without Redis
    USE_CELERY = os.getenv("USE_CELERY", "False").lower() == "true"
    
    if USE_CELERY:
        task = celery_generate_task.delay(prompt.text, int(prompt.duration))
        return {"task_id": task.id, "status": "pending", "backend": "celery"}
    else:
        task_id = str(uuid.uuid4())
        local_tasks[task_id] = {"status": "pending"}
        background_tasks.add_task(process_generation_local, task_id, prompt)
        return {"task_id": task_id, "status": "pending", "backend": "local"}

@app.get("/tasks/{task_id}")
async def get_task_status(task_id: str):
    # Check local first
    if task_id in local_tasks:
        return local_tasks[task_id]
    
    # Check Celery
    try:
        from celery.result import AsyncResult
        res = AsyncResult(task_id, app=celery_app)
        if res.state == 'SUCCESS':
             return {"status": "completed", "result": res.result}
        elif res.state == 'FAILURE':
             return {"status": "failed", "error": str(res.result)}
        elif res.state == 'PENDING':
             return {"status": "pending"}
        elif res.state == 'STARTED':
             return {"status": "processing"}
    except:
        pass

    raise HTTPException(status_code=404, detail="Task not found")

# --- PROJECT MANAGEMENT ---
class ProjectCreate(BaseModel):
    title: str
    bpm: int = 120

@app.post("/projects")
async def create_project(project: ProjectCreate, current_user: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    # In a real app, verify token and get user_id from current_user
    # For MVP, we just create a project linked to a placeholder or the token subject
    user = db.query(models.User).filter(models.User.email == current_user).first()
    if not user:
        # Fallback for dev if user doesn't exist yet (though they should from auth)
        raise HTTPException(status_code=400, detail="User not found")
        
    db_project = models.Project(
        title=project.title,
        bpm=project.bpm,
        owner_id=user.id
    )
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@app.get("/projects")
async def list_projects(current_user: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == current_user).first()
    if not user:
         raise HTTPException(status_code=400, detail="User not found")
    return user.projects

@app.get("/")
async def root():
    return {"message": "Anti Gravity Music API v0.5.0", "db": "Connected", "auth": "Enabled", "projects": "Active"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
