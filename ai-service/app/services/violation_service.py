import os
import cv2
from datetime import datetime

from app.services.notifier import send_to_backend

SAVE_DIR = "saved_images"

os.makedirs(SAVE_DIR, exist_ok=True)


def handle_detection_event(frame, detections):
    if not detections:
        return frame

    now = datetime.now()

    has_nohelmet = any(
        d["class_name"] == "nohelmet"
        for d in detections
    )

    filename = None

    if has_nohelmet:
        filename = (
            f"violation_"
            f"{now.strftime('%Y%m%d_%H%M%S_%f')}.jpg"
        )

        path = os.path.join(SAVE_DIR, filename)

        cv2.imwrite(path, frame)

    payload = {
        "camera": "kadudampit",
        "timestamp": now.isoformat(),
        "image_url": filename,
        "has_nohelmet": has_nohelmet,
        "types": list(set(d["class_name"] for d in detections)),
        "detections": [
            {
                "type": d["class_name"],
                "confidence": d["confidence"],
                "box": d["box"]
            }
            for d in detections
        ]
    }

    print("SEND:", payload)

    send_to_backend(payload)

    return frame