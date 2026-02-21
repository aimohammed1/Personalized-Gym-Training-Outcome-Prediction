
import requests
import json
import sys

# Test data reflecting valid inputs
test_payload = {
    "Age": 25,
    "Gender": "Male",
    "Weight (kg)": 75.5,
    "Height (m)": 1.75,
    "Max_BPM": 180,
    "Avg_BPM": 150,
    "Resting_BPM": 60,
    "Session_Duration (hours)": 1.0,
    "Workout_Type": "Cardio",
    "Fat_Percentage": 15.0,
    "Water_Intake (liters)": 2.0,
    "Workout_Frequency (days/week)": 3,
    "Experience_Level": 2,
    "BMI": 24.65
}

print("="*50)
print("🔍 SYSTEM DIAGNOSTIC: Backend API Test")
print("="*50)

try:
    # 1. Test Health Check
    print("\n[1/2] Testing Connection (Main Route)...")
    try:
        r = requests.get('http://localhost:5000/', timeout=5)
        print(f"Status Code: {r.status_code}")
        print(f"Response: {r.text[:100]}...")
        if r.status_code == 200:
            print("✅ Backend is reachable.")
        else:
            print("❌ Backend returned unexpected status.")
    except Exception as e:
        print(f"❌ CONNECTION FAILED: {e}")
        print("\nCRITICAL: The backend server is NOT running.")
        print("Please run 'start_server.bat' and keep the window open.")
        sys.exit(1)

    # 2. Test Prediction
    print("\n[2/2] Testing Prediction Model (/predict)...")
    headers = {'Content-Type': 'application/json'}
    r = requests.post('http://localhost:5000/predict', headers=headers, json=test_payload)
    
    print(f"Status Code: {r.status_code}")
    try:
        response_json = r.json()
        print(f"Response: {json.dumps(response_json, indent=2)}")
        
        if response_json.get('success'):
            print(f"\n✅ PREDICTION SUCCESSFUL: {response_json['predicted_calories']} calories")
        else:
            print(f"\n❌ PREDICTION FAILED. Error: {response_json.get('error')}")
    except:
        print(f"❌ Could not parse JSON response: {r.text}")

except Exception as e:
    print(f"\n❌ UNEXPECTED ERROR: {e}")
