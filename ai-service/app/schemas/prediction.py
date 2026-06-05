from pydantic import BaseModel

class Detection(BaseModel):
    class_name: str
    confidence: float
    box: list[int]

class PredictionResponse(BaseModel):
    detections: list[Detection]