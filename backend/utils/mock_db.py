import time
from datetime import datetime

# In-memory database for mock analytics and history
HISTORY = []

def add_history(filename, prediction_result):
    entry = {
        'id': len(HISTORY) + 1,
        'filename': filename,
        'result': prediction_result,
        'timestamp': datetime.now().isoformat()
    }
    HISTORY.append(entry)
    return entry

def get_analytics():
    # Generate advanced mock analytics
    return {
        "total_detected": len(HISTORY) + 142503,
        "accuracy": 94.8,
        "severity_index": "Moderate",
        "health_score": 72,
        "insights": [
            "Plastic debris increased by 32% this week.",
            "Fishing net pollution detected frequently in coastal regions.",
            "Critical pollution levels identified in Zone 4."
        ],
        "distribution": [
            {"name": "Plastic", "value": 45},
            {"name": "Fishing Nets", "value": 25},
            {"name": "Glass", "value": 15},
            {"name": "Metal", "value": 10},
            {"name": "Organic", "value": 5}
        ],
        "weekly_trends": [
            {"day": "Mon", "count": 120},
            {"day": "Tue", "count": 150},
            {"day": "Wed", "count": 180},
            {"day": "Thu", "count": 130},
            {"day": "Fri", "count": 210},
            {"day": "Sat", "count": 250},
            {"day": "Sun", "count": 190}
        ]
    }
