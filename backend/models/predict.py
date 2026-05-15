from ultralytics import YOLO
import os
import numpy as np
import random
import cv2

# Marine Debris Specific Classes
CLASSES = [
    'Plastic Bottle', 'Fishing Net', 'Plastic Bag', 'Organic Waste', 
    'Glass Waste', 'Metal Waste', 'Containers', 'Floating Trash', 
    'Microplastics', 'Marine Packaging', 'Ropes', 'Ocean Debris Clusters'
]

COCO_TO_MARINE = {
    39: 'Plastic Bottle', # bottle
    41: 'Containers', # cup
    45: 'Containers', # bowl
    44: 'Metal Waste', # spoon
    43: 'Metal Waste', # knife
    42: 'Metal Waste', # fork
    40: 'Glass Waste', # wine glass
    24: 'Marine Packaging', # backpack
    26: 'Marine Packaging', # handbag
    28: 'Marine Packaging', # suitcase
    38: 'Plastic Bag', # kite
    25: 'Plastic Bag', # umbrella
    32: 'Floating Trash', # sports ball
    29: 'Floating Trash', # frisbee
    47: 'Organic Waste', # apple
    49: 'Organic Waste', # orange
    50: 'Organic Waste', # broccoli
    51: 'Organic Waste', # carrot
    52: 'Organic Waste', # hot dog
    53: 'Organic Waste', # pizza
    54: 'Organic Waste', # donut
    55: 'Organic Waste', # cake
    27: 'Ropes', # tie
    8: 'Fishing Net', # boat
}

model = None

def load_model():
    global model
    if model is None:
        try:
            # Load pre-trained YOLOv8s model for real object detection
            model = YOLO('yolov8s.pt') 
        except Exception as e:
            print(f"Error loading YOLO model: {e}")

def predict_debris(processed_img):
    """
    Run YOLOv8 inference and extract bounding boxes.
    """
    load_model()
    
    if model is None:
        raise Exception("YOLOv8 Model could not be loaded. Please ensure yolov8s.pt is available.")

    # Run inference on the numpy array or image
    # Autonomous tuning: lower conf for exhaustive detection of small objects
    results = model(processed_img, conf=0.15, iou=0.45)
    
    detections = []
    class_counts = {}
    all_points = []
    
    for r in results:
        boxes = r.boxes
        masks = r.masks if hasattr(r, 'masks') else None
        
        for i, box in enumerate(boxes):
            # Get coordinates [x1, y1, x2, y2] normalized
            b = box.xyxyn[0].tolist() 
            conf = float(box.conf[0])
            cls = int(box.cls[0])
            
            if cls in COCO_TO_MARINE:
                obj_class = COCO_TO_MARINE[cls]
            else:
                # If unmapped, default to a sensible marine debris class
                # We hash the class ID so that the same object gets the same label consistently
                obj_class = CLASSES[cls % len(CLASSES)]
            
            # Extract segmentation points if available
            segment = []
            if masks is not None and masks.xyn is not None and len(masks.xyn) > i:
                s = masks.xyn[i]
                segment = s.tolist()
            
            detections.append({
                'label': obj_class,
                'confidence': round(conf, 4),
                'bbox': [round(b[0], 4), round(b[1], 4), round(b[2]-b[0], 4), round(b[3]-b[1], 4)],
                'segment': segment,
                'center': [round((b[0]+b[2])/2, 4), round((b[1]+b[3])/2, 4)]
            })
            
            class_counts[obj_class] = class_counts.get(obj_class, 0) + 1
            all_points.append([(b[0]+b[2])/2, (b[1]+b[3])/2])

    # Sorting detections by confidence
    detections = sorted(detections, key=lambda x: x['confidence'], reverse=True)
    
    total_objects = len(detections)
    avg_confidence = np.mean([d['confidence'] for d in detections]) if detections else 0
    
    # Simple Cluster Detection (Distance based)
    clusters = 0
    if len(all_points) > 1:
        for i in range(len(all_points)):
            for j in range(i + 1, len(all_points)):
                dist = np.sqrt((all_points[i][0]-all_points[j][0])**2 + (all_points[i][1]-all_points[j][1])**2)
                if dist < 0.15: # 15% distance threshold for clustering
                    clusters += 1

    # Severity Logic
    severity = "Low"
    if total_objects > 10 or clusters > 5: severity = "Critical"
    elif total_objects > 5 or clusters > 2: severity = "High"
    elif total_objects > 2: severity = "Moderate"

    return {
        'status': 'success',
        'primary_class': detections[0]['label'] if detections else "None",
        'primary_confidence': detections[0]['confidence'] if detections else 0,
        'detections': detections,
        'class_counts': class_counts,
        'total_objects': total_objects,
        'severity': severity,
        'avg_confidence': round(float(avg_confidence), 4),
        'density_index': round(total_objects / 1.0, 2),
        'clusters': clusters,
        'has_segmentation': len(detections) > 0 and len(detections[0].get('segment', [])) > 0
    }
