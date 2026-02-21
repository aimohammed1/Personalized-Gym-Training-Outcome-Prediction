"""
Flask Backend API for Calories Burned Prediction
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import os

app = Flask(__name__, static_folder='../frontend', static_url_path='')
CORS(app)  # Enable CORS for frontend communication

# Load the trained model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'model', 'calories_model.pkl')
model = None

try:
    model = joblib.load(MODEL_PATH)
    print("✓ Model loaded successfully!")
except Exception as e:
    print(f"✗ Error loading model: {e}")

@app.route('/')
def home():
    """Serve the frontend application"""
    return app.send_static_file('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    """
    Predict calories burned based on user input
    Expected JSON format:
    {
        "Age": 25,
        "Gender": "Male",
        "Weight (kg)": 70,
        "Height (m)": 1.75,
        "Max_BPM": 180,
        "Avg_BPM": 150,
        "Resting_BPM": 60,
        "Session_Duration (hours)": 1.5,
        "Workout_Type": "Cardio",
        "Fat_Percentage": 15,
        "Water_Intake (liters)": 2.5,
        "Workout_Frequency (days/week)": 4,
        "Experience_Level": 2,
        "BMI": 22.86
    }
    """
    try:
        # Get JSON data from request
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided'
            }), 400
        
        # Validate required fields
        required_fields = [
            'Age', 'Gender', 'Weight (kg)', 'Height (m)', 
            'Max_BPM', 'Avg_BPM', 'Resting_BPM', 
            'Session_Duration (hours)', 'Workout_Type', 
            'Fat_Percentage', 'Water_Intake (liters)', 
            'Workout_Frequency (days/week)', 'Experience_Level', 'BMI'
        ]
        
        missing_fields = [field for field in required_fields if field not in data]
        if missing_fields:
            return jsonify({
                'success': False,
                'error': f'Missing required fields: {", ".join(missing_fields)}'
            }), 400
        
        # Create DataFrame with the same structure as training data
        input_df = pd.DataFrame([data])
        
        # Make prediction
        prediction = model.predict(input_df)[0]
        
        # Return prediction
        return jsonify({
            'success': True,
            'predicted_calories': round(prediction, 2),
            'input': data
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/upload', methods=['POST'])
def upload_csv():
    """
    Handle CSV file upload and return JSON data for table display
    """
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file part'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'success': False, 'error': 'No selected file'}), 400
        
        if file and file.filename.endswith('.csv'):
            df = pd.read_csv(file)
            
            # Required columns for model
            required_columns = [
                'Age', 'Gender', 'Weight (kg)', 'Height (m)', 
                'Max_BPM', 'Avg_BPM', 'Resting_BPM', 
                'Session_Duration (hours)', 'Workout_Type', 
                'Fat_Percentage', 'Water_Intake (liters)', 
                'Workout_Frequency (days/week)', 'Experience_Level', 'BMI'
            ]
            
            # Check if required columns exist (case-insensitive)
            df_cols = [c.lower() for c in df.columns]
            req_cols_lower = [c.lower() for c in required_columns]
            
            missing = [c for c in required_columns if c.lower() not in df_cols]
            
            if missing:
                return jsonify({
                    'success': False, 
                    'error': f'Missing columns: {", ".join(missing)}'
                }), 400
            
            # Convert to JSON records
            data = df.to_dict(orient='records')
            
            return jsonify({
                'success': True,
                'data': data,
                'count': len(data)
            })
        
        return jsonify({'success': False, 'error': 'Invalid file format. Please upload CSV.'}), 400
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/predict-batch', methods=['POST'])
def predict_batch():
    """
    Predict calories for multiple records
    """
    try:
        data = request.get_json()
        if not data or not isinstance(data, list):
            return jsonify({'success': False, 'error': 'Invalid data format'}), 400
            
        input_df = pd.DataFrame(data)
        predictions = model.predict(input_df)
        
        return jsonify({
            'success': True,
            'predictions': predictions.tolist()
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/model-info', methods=['GET'])
def model_info():
    """Get information about the loaded model"""
    if model is None:
        return jsonify({
            'success': False,
            'error': 'Model not loaded'
        }), 500
    
    return jsonify({
        'success': True,
        'model_type': str(type(model['model']).__name__),
        'features': {
            'numerical': [
                'Age', 'Weight (kg)', 'Height (m)', 'Max_BPM', 'Avg_BPM', 
                'Resting_BPM', 'Session_Duration (hours)', 'Fat_Percentage', 
                'Water_Intake (liters)', 'Workout_Frequency (days/week)', 
                'Experience_Level', 'BMI'
            ],
            'categorical': ['Gender', 'Workout_Type']
        }
    })

if __name__ == '__main__':
    print("="*60)
    print("STARTING FLASK SERVER")
    print("="*60)
    print("API Endpoints:")
    print("  - GET  /            : Health check")
    print("  - POST /predict     : Predict calories burned")
    print("  - GET  /model-info  : Get model information")
    print("="*60)
    app.run(debug=True, port=5000)
