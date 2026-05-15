import os
from flask import Flask
from flask_cors import CORS
from routes.api import api_blueprint

def create_app():
    app = Flask(__name__)
    CORS(app) # Enable CORS for frontend-backend communication
    
    # Configure upload folder
    UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
    
    # Register blueprints
    app.register_blueprint(api_blueprint, url_prefix='/api')
    
    @app.route('/health', methods=['GET'])
    def health_check():
        return {'status': 'healthy', 'message': 'Marine Debris Detection API is running'}, 200

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000, debug=True)
