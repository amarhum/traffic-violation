from ultralytics import YOLO

from app.core.config import (
    MODEL_PATH,
    CONFIDENCE
)


class YOLOService:

    def __init__(self):

        print(
            "Loading model:",
            MODEL_PATH
        )

        self.model = YOLO(
            MODEL_PATH
        )

        print(
            "Model loaded"
        )

        print(
            self.model.names
        )

    def predict(self, frame):

        results = self.model(
            frame,
            conf=0.25,
            verbose=False
        )

        detections = []

        for result in results:

            # print("Jumlah box:", len(result.boxes))

            for box in result.boxes:

                cls_id = int(box.cls.cpu().numpy()[0])

                confidence = float(
                    box.conf.cpu().numpy()[0]
                )

                x1, y1, x2, y2 = map(
                    int,
                    box.xyxy.cpu().numpy()[0]
                )

                detections.append({
                    "class_name": self.model.names[cls_id],
                    "confidence": confidence,
                    "box": [x1, y1, x2, y2]
                })

        # print("TOTAL DETECTION:", len(detections))

        return detections

yolo_service = YOLOService()