current_camera = {
    "camera_key": None,
    "camera_name": None,
    "stream_url": None,
}


def set_current_camera(camera_key, camera_name, stream_url):
    current_camera["camera_key"] = camera_key
    current_camera["camera_name"] = camera_name
    current_camera["stream_url"] = stream_url


def clear_current_camera():
    current_camera["camera_key"] = None
    current_camera["camera_name"] = None
    current_camera["stream_url"] = None


def get_current_camera():
    return current_camera