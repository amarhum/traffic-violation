import requests

BACKEND_URL = "http://localhost:3000/api/violation"


def send_to_backend(data):
    try:
        response = requests.post(
            BACKEND_URL,
            json=data,
            timeout=5
        )

        print("Backend response:", response.status_code)
        print("Backend body:", response.text)

    except Exception as e:
        print("Failed send:", str(e))