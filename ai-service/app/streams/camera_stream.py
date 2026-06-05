# import cv2
# import time

# from app.services.yolo_service import yolo_service
# from app.services.violation_service import handle_detection_event
# from app.services.camera_state import get_current_camera


# # camera_url = (
# #     # "https://cctv-dishub.sukabumikab.go.id/hls/kadudampit/stream.m3u8"
# #     "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_6_Mall_Utara.stream/chunklist_w1823782174.m3u8"
# # )


# # def open_capture():
# #     cap = cv2.VideoCapture(camera_url)

# #     cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)

# #     return cap

# def open_capture():
#     camera = get_current_camera()
#     camera_url = camera.get("stream_url")

#     if not camera_url:
#         print("No camera selected")
#         return None

#     cap = cv2.VideoCapture(camera_url)
#     cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)

#     return cap

# cap = open_capture()

# def draw_boxes(frame, detections):

#     frame_h, frame_w = frame.shape[:2]
#     # print("Drawing:", len(detections))

#     for det in detections:

#         x1, y1, x2, y2 = det["box"]

#         label = (
#             f"{det['class_name']} "
#             f"{det['confidence']:.2f}"
#         )

#         if det["class_name"] == "helmet":
#             color = (0, 255, 0)
#         else:
#             color = (0, 0, 255)

#         cv2.rectangle(
#             frame,
#             (x1, y1),
#             (x2, y2),
#             color,
#             2
#         )

#         cv2.putText(
#             frame,
#             label,
#             (x1, max(y1 - 10, 20)),
#             cv2.FONT_HERSHEY_SIMPLEX,
#             0.6,
#             color,
#             2
#         )

#     return frame


# def generate_frames():

#     global cap

#     frame_count = 0

#     last_detections = []

#     last_violation_time = 0

#     while True:

#         if cap is None:
#             cap = open_capture()

#             if cap is None:
#                 time.sleep(1)
#                 continue

#         ret, frame = cap.read()

#         if not ret:

#             print(
#                 "Stream disconnected, reconnecting..."
#             )

#             cap.release()

#             time.sleep(1)

#             cap = open_capture()

#             continue

#         frame_count += 1

#         if frame_count % 5 == 0:

#             try:

#                 original_h, original_w = (
#                     frame.shape[:2]
#                 )

#                 small_frame = cv2.resize(
#                     frame,
#                     (640, 360)
#                 )

#                 detections = yolo_service.predict(
#                     small_frame
#                 )

#                 scaled_detections = []

#                 scale_x = original_w / 640
#                 scale_y = original_h / 360

#                 for det in detections:

#                     x1, y1, x2, y2 = det["box"]

#                     scaled_detections.append({
#                         "class_name":
#                             det["class_name"],

#                         "confidence":
#                             det["confidence"],

#                         "box": [
#                             int(x1 * scale_x),
#                             int(y1 * scale_y),
#                             int(x2 * scale_x),
#                             int(y2 * scale_y)
#                         ]
#                     })

#                 last_detections = (
#                     scaled_detections
#                 )

#             except Exception as e:

#                 print(
#                     "YOLO Error:",
#                     str(e)
#                 )

#         # ==================================
#         # SAVE + SEND KE BACKEND
#         # MAX 1X / 10 DETIK
#         # ==================================

#         has_nohelmet = any(
#             d["class_name"] == "nohelmet"
#             for d in last_detections
#         )

#         if (
#             has_nohelmet
#             and
#             time.time() - last_violation_time > 10
#         ):

#             handle_detection_event(
#                 frame,
#                 last_detections
#             )

#             last_violation_time = (
#                 time.time()
#             )

#         frame = draw_boxes(
#             frame,
#             last_detections
#         )

#         success, buffer = cv2.imencode(
#             ".jpg",
#             frame,
#             [
#                 cv2.IMWRITE_JPEG_QUALITY,
#                 70
#             ]
#         )

#         if not success:
#             continue

#         yield (
#             b"--frame\r\n"
#             b"Content-Type: image/jpeg\r\n\r\n"
#             + buffer.tobytes()
#             + b"\r\n"
#         )

import cv2
import time

from app.services.yolo_service import yolo_service
from app.services.violation_service import handle_detection_event
from app.services.camera_state import get_current_camera

cap = None
active_stream_url = None


def normalize_stream_url(stream_url):
    if stream_url is None:
        return None

    stream_url = str(stream_url).strip()

    if not stream_url:
        return None

    if stream_url.isdigit():
        return int(stream_url)

    return stream_url


def open_capture(stream_url):
    source = normalize_stream_url(stream_url)

    if source is None:
        print("No camera selected")
        return None

    print("Opening stream:", source)

    capture = cv2.VideoCapture(source)
    capture.set(cv2.CAP_PROP_BUFFERSIZE, 1)

    if not capture.isOpened():
        print("Failed to open stream:", source)
        capture.release()
        return None

    return capture


def draw_boxes(frame, detections):
    for det in detections:
        x1, y1, x2, y2 = det["box"]

        label = (
            f"{det['class_name']} "
            f"{det['confidence']:.2f}"
        )

        if det["class_name"] == "helmet":
            color = (0, 255, 0)
        else:
            color = (0, 0, 255)

        cv2.rectangle(
            frame,
            (x1, y1),
            (x2, y2),
            color,
            2
        )

        cv2.putText(
            frame,
            label,
            (x1, max(y1 - 10, 20)),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            color,
            2
        )

    return frame


def generate_frames():
    global cap
    global active_stream_url

    frame_count = 0
    last_detections = []
    last_violation_time = 0

    while True:
        camera = get_current_camera()
        stream_url = camera.get("stream_url")

        if not stream_url:
            time.sleep(1)
            continue

        if stream_url != active_stream_url:
            print("Camera changed. Reopening stream.")

            if cap is not None:
                cap.release()
                cap = None

            active_stream_url = stream_url
            cap = open_capture(stream_url)

            if cap is None:
                time.sleep(2)
                continue

        if cap is None:
            cap = open_capture(stream_url)

            if cap is None:
                time.sleep(2)
                continue

        ret, frame = cap.read()

        if not ret:
            print("Stream disconnected, reconnecting...")

            if cap is not None:
                cap.release()

            cap = None
            time.sleep(2)
            continue

        frame_count += 1

        if frame_count % 5 == 0:
            try:
                original_h, original_w = frame.shape[:2]

                small_frame = cv2.resize(
                    frame,
                    (640, 360)
                )

                detections = yolo_service.predict(
                    small_frame
                )

                scaled_detections = []

                scale_x = original_w / 640
                scale_y = original_h / 360

                for det in detections:
                    x1, y1, x2, y2 = det["box"]

                    scaled_detections.append({
                        "class_name": det["class_name"],
                        "confidence": det["confidence"],
                        "box": [
                            int(x1 * scale_x),
                            int(y1 * scale_y),
                            int(x2 * scale_x),
                            int(y2 * scale_y)
                        ]
                    })

                last_detections = scaled_detections

            except Exception as e:
                print("YOLO Error:", str(e))

        has_nohelmet = any(
            d["class_name"] == "nohelmet"
            for d in last_detections
        )

        if (
            has_nohelmet
            and
            time.time() - last_violation_time > 10
        ):
            handle_detection_event(
                frame,
                last_detections
            )

            last_violation_time = time.time()

        frame = draw_boxes(
            frame,
            last_detections
        )

        success, buffer = cv2.imencode(
            ".jpg",
            frame,
            [
                cv2.IMWRITE_JPEG_QUALITY,
                70
            ]
        )

        if not success:
            continue

        yield (
            b"--frame\r\n"
            b"Content-Type: image/jpeg\r\n\r\n"
            + buffer.tobytes()
            + b"\r\n"
        )