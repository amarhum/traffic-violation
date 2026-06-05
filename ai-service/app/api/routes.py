from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.streams.camera_stream import generate_frames
import cv2
import base64
import numpy as np
from fastapi import UploadFile, File
from app.services.yolo_service import yolo_service
from pydantic import BaseModel

from app.services.camera_state import (
    set_current_camera,
    clear_current_camera,
    get_current_camera
)

router = APIRouter()

class CameraStartRequest(BaseModel):
    camera_key: str
    camera_name: str
    stream_url: str


@router.get("/stream")
def stream():
    
    
    return StreamingResponse(
        generate_frames(),
        media_type="multipart/x-mixed-replace; boundary=frame"
    )

@router.post("/predict")
async def predict(
    file: UploadFile = File(...)
):

    contents = await file.read()

    image = cv2.imdecode(
        np.frombuffer(contents, np.uint8),
        cv2.IMREAD_COLOR
    )

    detections = yolo_service.predict(image)

    # DRAW BOXES
    for det in detections:

        x1, y1, x2, y2 = det["box"]

        color = (
            (0, 255, 0)
            if det["class_name"] == "helmet"
            else (0, 0, 255)
        )

        cv2.rectangle(
            image,
            (x1, y1),
            (x2, y2),
            color,
            2
        )

        cv2.putText(
            image,
            f'{det["class_name"]} {det["confidence"]:.2f}',
            (x1, y1 - 10),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            color,
            2
        )

    _, buffer = cv2.imencode(".jpg", image)

    image_base64 = base64.b64encode(
        buffer.tobytes()
    ).decode()

    return {
        "detections": detections,
        "image": image_base64
    }

@router.post("/camera/start")
def start_camera(payload: CameraStartRequest):
    print("START CAMERA:")
    print("KEY:", payload.camera_key)
    print("NAME:", payload.camera_name)
    print("URL:", payload.stream_url)

    set_current_camera(
        payload.camera_key,
        payload.camera_name,
        payload.stream_url
    )

    return {
        "success": True,
        "message": "Camera started",
        "data": get_current_camera()
    }


@router.post("/camera/stop")
def stop_camera():
    clear_current_camera()

    return {
        "success": True,
        "message": "Camera stopped"
    }


@router.get("/camera/current")
def current_camera():
    return {
        "success": True,
        "data": get_current_camera()
    }