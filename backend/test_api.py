import requests
import cv2
import numpy as np

# Create a dummy image
img = np.zeros((100, 100, 3), dtype=np.uint8)
cv2.imwrite("test_image.jpg", img)

try:
    with open("test_image.jpg", "rb") as f:
        print("Sending request...")
        res = requests.post("http://localhost:5000/api/predict", files={"file": f}, timeout=10)
        print("Response:", res.status_code, res.text)
except Exception as e:
    print("Error:", e)
