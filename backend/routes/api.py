import os
from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
from utils.image_processor import process_image
from models.predict import predict_debris
from utils.mock_db import add_history, get_analytics, HISTORY
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

api_blueprint = Blueprint('api', __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@api_blueprint.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files and 'image' not in request.files:
        return jsonify({'error': 'No image file provided'}), 400
        
    file = request.files.get('file') or request.files.get('image')
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
        
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        try:
            # 1. Advanced Preprocessing
            processed_img = process_image(filepath)
            
            # 2. YOLOv8 Inference
            result = predict_debris(processed_img)
            
            # Save to history
            add_history(filename, result)
            
            return jsonify({
                'status': 'success',
                'data': result
            }), 200
            
        except Exception as e:
            return jsonify({'error': str(e), 'status': 'failed'}), 500
            
    return jsonify({'error': 'Invalid file type.'}), 400

import base64
import numpy as np
import cv2

@api_blueprint.route('/webcam-predict', methods=['POST'])
def webcam_predict():
    """Endpoint for real-time webcam frame analysis"""
    data = request.json
    if not data or 'image' not in data:
        return jsonify({'error': 'No image data provided'}), 400
    
    try:
        # Decode base64 image
        img_data = data['image'].split(",")[1]
        img_bytes = base64.b64decode(img_data)
        nparr = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            return jsonify({'error': 'Could not decode image'}), 400

        result = predict_debris(img)
        return jsonify({
            'status': 'success',
            'data': result
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

import json

@api_blueprint.route('/generate-analysis', methods=['POST'])
def generate_analysis():
    data = request.json
    try:
        model = genai.GenerativeModel('gemini-1.5-flash') # Using stable flash model
        prompt = f"""
        AS A SENIOR MARINE BIOLOGIST AND ENVIRONMENTAL DATA SCIENTIST:
        Analyze these multi-object detection results from a YOLOv8-powered marine monitoring system:
        
        PRIMARY DETECTION: {data.get('primary_class', 'Unknown')}
        CONFIDENCE: {data.get('primary_confidence', 0) * 100}%
        TOTAL OBJECTS: {data.get('total_objects', 0)}
        OBJECT COMPOSITION: {data.get('class_counts', {{}})}
        SEVERITY LEVEL: {data.get('severity', 'Unknown')}
        DENSITY INDEX: {data.get('density_index', 0)}
        
        GENERATE A PROFESSIONAL, DEEP-TECHNICAL ENVIRONMENTAL IMPACT REPORT.
        
        The JSON must exactly match this structure:
        {{
            "analysis": "DETECTION SUMMARY\\n[2 sentences]\\n\\nENVIRONMENTAL IMPACT\\n[2 sentences]\\n\\nRISK ASSESSMENT\\n[2 sentences]\\n\\nCLEANUP RECOMMENDATIONS\\n[2 sentences]\\n\\nSUSTAINABILITY INSIGHTS\\n[2 sentences]",
            "clahe_explanation": "Technical explanation of how the OpenCV preprocessing (CLAHE, Bilateral filtering, Sharpening) improved detection accuracy for these specific {data.get('primary_class', 'Unknown')} objects.",
            "gradcam_explanation": "Technical explanation of how the attention maps/YOLO focus regions confirm the spatial localization of {data.get('primary_class', 'Unknown')} clusters."
        }}
        """
        response = model.generate_content(prompt)
        
        raw_text = response.text.strip()
        if "```json" in raw_text:
            raw_text = raw_text.split("```json")[1].split("```")[0].strip()
        elif "```" in raw_text:
            raw_text = raw_text.split("```")[1].split("```")[0].strip()
            
        parsed_data = json.loads(raw_text)
        
        return jsonify({
            'status': 'success',
            'analysis': parsed_data.get('analysis', ''),
            'clahe_explanation': parsed_data.get('clahe_explanation', ''),
            'gradcam_explanation': parsed_data.get('gradcam_explanation', '')
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@api_blueprint.route('/analytics', methods=['GET'])
def analytics():
    return jsonify({
        'status': 'success',
        'data': get_analytics()
    }), 200

@api_blueprint.route('/history', methods=['GET'])
def history():
    return jsonify({
        'status': 'success',
        'data': list(reversed(HISTORY))[:10] # Return last 10 entries
    }), 200

@api_blueprint.route('/model-info', methods=['GET'])
def model_info():
    return jsonify({
        'status': 'success',
        'data': {
            'architecture': 'YOLOv8-Segmentation',
            'base_parameters': '3.2M',
            'trainable_parameters': '3.2M',
            'layers': 225,
            'input_shape': [640, 640, 3],
            'output_classes': 10,
            'features': ['Instance Segmentation', 'Cluster Detection', 'Density Mapping'],
            'comparisons': [
                {'model': 'YOLOv8-Nano-Seg', 'accuracy': 92.5, 'speed_ms': 8, 'size_mb': 6},
                {'model': 'Mask R-CNN', 'accuracy': 94.8, 'speed_ms': 120, 'size_mb': 160},
                {'model': 'DeepLabV3+', 'accuracy': 93.1, 'speed_ms': 85, 'size_mb': 110}
            ]
        }
    }), 200
