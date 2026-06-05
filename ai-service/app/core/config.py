from pathlib import Path
from dotenv import load_dotenv
import os

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent.parent

MODEL_PATH = str(BASE_DIR / os.getenv("MODEL_PATH", "models/best.pt"))

CONFIDENCE = float(os.getenv("CONFIDENCE", 0.01))