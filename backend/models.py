from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, JSON, DateTime
from sqlalchemy.orm import relationship
from database import Base
import datetime
import uuid

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=generate_uuid)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)
    projects = relationship("Project", back_populates="owner")

class Project(Base):
    __tablename__ = "projects"

    id = Column(String, primary_key=True, default=generate_uuid)
    title = Column(String, index=True)
    bpm = Column(Integer, default=120)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow)
    owner_id = Column(String, ForeignKey("users.id"))
    
    owner = relationship("User", back_populates="projects")
    tracks = relationship("Track", back_populates="project")

class Track(Base):
    __tablename__ = "tracks"

    id = Column(String, primary_key=True, default=generate_uuid)
    title = Column(String)
    audio_url = Column(String)
    duration = Column(Float)
    waveform = Column(JSON) # Store waveform as JSON array
    prompt = Column(String)
    project_id = Column(String, ForeignKey("projects.id"))
    
    project = relationship("Project", back_populates="tracks")
