import torch
from audiocraft.models import MusicGen
from audiocraft.data.audio import audio_write
import os
import uuid
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class MusicGenService:
    def __init__(self):
        self.model = None
        self.output_dir = "generated_audio"
        os.makedirs(self.output_dir, exist_ok=True)

    def load_model(self, version='small'):
        """
        Load MusicGen model. 
        Versions: 'small', 'medium', 'melody', 'large'.
        'small' is recommended for local CPU/low-VRAM usage.
        """
        logger.info(f"Loading MusicGen {version} model...")
        try:
            self.model = MusicGen.get_pretrained(f'facebook/musicgen-{version}')
            
            # Check for GPU
            device = 'cuda' if torch.cuda.is_available() else 'cpu'
            logger.info(f"Using device: {device}")
            self.model.set_generation_params(duration=10) # Default duration
            
        except Exception as e:
            logger.error(f"Failed to load model: {e}")
            raise e

    def generate(self, prompt: str, duration: int = 10):
        if not self.model:
            self.load_model()
            
        logger.info(f"Generating music for prompt: '{prompt}' ({duration}s)")
        
        self.model.set_generation_params(duration=duration)
        
        # Determine output path
        track_id = str(uuid.uuid4())
        
        # Generate
        wav = self.model.generate([prompt], progress=True)
        
        # Save to file
        # wav is (1, 1, 32000 * duration)
        filename = f"{track_id}"
        filepath = os.path.join(self.output_dir, filename)
        
        # audio_write appends .wav automatically
        audio_write(filepath, wav[0].cpu(), self.model.sample_rate, strategy="loudness", loudness_headroom_db=16)
        
        full_path = f"{filepath}.wav"
        logger.info(f"Saved generated audio to: {full_path}")
        
        return {
            "id": track_id,
            "path": full_path,
            "duration": duration,
            "bpm": 120 # Auto-detection to be added later
        }

# Singleton instance
music_service = MusicGenService()
