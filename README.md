# Marine Debris Detection Using CNN

An AI-powered full-stack web application designed to detect and classify marine waste objects from images using Deep Learning, Computer Vision, and a modern responsive interface.

## 🌟 Project Overview

This project provides a complete solution to identify marine debris. It uses a **MobileNetV2** Convolutional Neural Network (CNN) trained with Transfer Learning to classify images into categories such as Plastic, Metal, Glass, Fishing Nets, and Organic Waste.

The application features a sleek, premium, and highly responsive React frontend with glassmorphism design, and a robust Flask backend that handles image preprocessing with OpenCV and model inference using TensorFlow/Keras.

## 🛠️ Technology Stack

- **Frontend:** React.js, TypeScript, Vite, Framer Motion, Axios, React Dropzone
- **Backend:** Python, Flask, Flask-CORS, Werkzeug
- **AI/ML:** TensorFlow, Keras, MobileNetV2 (Transfer Learning)
- **Image Processing:** OpenCV, NumPy

## 📁 Folder Structure

```text
project-root/
│
├── frontend/             # React.js + TypeScript application
│ ├── src/                # UI components, pages, and global CSS
│ ├── public/
│ └── package.json
│
├── backend/              # Flask API server
│ ├── app.py              # Main entry point
│ ├── routes/             # API routing (e.g., /predict)
│ ├── models/             # Model loading and prediction logic
│ ├── utils/              # OpenCV image preprocessing pipeline
│ ├── uploads/            # Temporary directory for uploaded images
│ └── requirements.txt    # Python dependencies
│
├── model/                # AI Model directory
│ ├── training.ipynb      # CNN training and data augmentation code
│ ├── marine_debris_model.h5 # Trained MobileNetV2 model
│ └── dataset/            # Training dataset folder
│
└── README.md
```

## 🚀 Installation & Setup

### 1. Clone the repository
```bash
git clone <repository_url>
cd Marine-Debris-Detection
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv

# Activate Virtual Environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask Server
python app.py
```
*The backend will run on `http://localhost:5000`*

### 3. Frontend Setup
Open a new terminal window.
```bash
cd frontend

# Install Node modules
npm install

# Start the development server
npm run dev
```
*The frontend will run on `http://localhost:5173`*

## 🧠 Model Training

1. Navigate to the `model/` directory.
2. Open `training.ipynb` using Jupyter Notebook or VS Code.
3. Organize your dataset inside `model/dataset/train` and `model/dataset/val` with respective class folders (`Plastic`, `Metal`, `Glass`, `Fishing Net`, `Organic Waste`).
4. Run the cells in the notebook to preprocess data, compile the MobileNetV2 model, and execute training.
5. The model will automatically save as `marine_debris_model.h5`. Make sure this file is placed inside the `model/` directory for the backend to use.

## 📡 API Usage

### `POST /api/predict`
Accepts a `multipart/form-data` request with an image file to predict the marine debris category.

**Request:**
- Key: `image`
- Value: `<image_file>` (JPEG, PNG)

**Response:**
```json
{
  "status": "success",
  "predicted_class": "Plastic",
  "confidence": 0.9452,
  "processing_status": "completed"
}
```

### `GET /health`
Checks the health status of the backend API.

## 🖼️ Screenshots Placeholder
*(Add your application screenshots here)*
- Home Page Dashboard
- Upload and Prediction Interface
- About Model Architecture

## 🔮 Future Enhancements
- Live webcam debris detection integration.
- Heatmap visualization using Grad-CAM.
- GPS tagging of debris locations to map pollution hotspots.
- Cloud deployment using Render/Netlify.
- Admin analytics dashboard for tracking detected waste over time.
