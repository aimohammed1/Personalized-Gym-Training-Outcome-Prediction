# 🏋️ Personalized Gym Training Outcome Prediction

A production-ready Machine Learning web application that predicts calories burned during gym training sessions using advanced AI algorithms.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-2.0+-green.svg)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-1.0+-orange.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 📌 Project Overview

This professional AI-powered fitness platform combines:
- **End-to-end ML pipeline** with data analysis, preprocessing, and model training
- **RESTful API backend** built with Flask
- **Modern bilingual frontend** supporting English and Arabic
- **High-accuracy predictions** using Linear Regression (R² = 0.98)

## 🎯 Features

✅ **Machine Learning**
- Linear Regression and Random Forest comparison
- 98% prediction accuracy (R² Score)
- Comprehensive model evaluation (MAE, RMSE, R²)

✅ **Backend API**
- Flask REST API with `/predict` endpoint
- Robust input validation
- JSON request/response handling

✅ **Frontend UI**
- Premium dark theme with glassmorphism
- Bilingual support (English/Arabic with RTL)
- Auto-BMI calculation
- Responsive design for all devices
- Smooth animations and micro-interactions

## 📂 Project Structure

```
fitness-ml-project/
│
├── data/
│   └── gym_members_exercise_tracking.csv    # Training dataset
│
├── notebooks/
│   ├── 01_data_analysis.ipynb               # EDA & Visualization
│   ├── 02_preprocessing.ipynb               # Feature Engineering
│   └── 03_model_training.ipynb              # Model Training & Evaluation
│
├── backend/
│   ├── app.py                               # Flask API
│   ├── requirements.txt                     # Python dependencies
│   └── model/
│       └── calories_model.pkl               # Trained model
│
├── frontend/
│   ├── index.html                           # Main HTML
│   ├── style.css                            # Premium styling
│   └── script.js                            # Logic & API calls
│
├── train_model.py                           # Standalone training script
└── README.md
```

## 📊 Dataset Features

| Feature | Description |
|---------|-------------|
| **Age** | Member's age |
| **Gender** | Male or Female |
| **Weight (kg)** | Body weight in kilograms |
| **Height (m)** | Height in meters |
| **Max_BPM** | Maximum heart rate during session |
| **Avg_BPM** | Average heart rate |
| **Resting_BPM** | Resting heart rate |
| **Session_Duration** | Workout duration in hours |
| **Workout_Type** | Cardio, Strength, HIIT, or Yoga |
| **Fat_Percentage** | Body fat percentage |
| **Water_Intake** | Water consumed in liters |
| **Workout_Frequency** | Sessions per week |
| **Experience_Level** | 1 (Beginner), 2 (Intermediate), 3 (Advanced) |
| **BMI** | Body Mass Index |
| **Calories_Burned** | Target variable (to predict) |

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)
- Web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone or navigate to the project directory**
```bash
cd "e:/Personalized Gym Training Outcome Prediction"
```

2. **Install Python dependencies**
```bash
pip install -r backend/requirements.txt
```

3. **Train the model** (if not already trained)
```bash
python train_model.py
```

### Running the Application

**Step 1: Start the Backend Server**

**✅ EASIEST METHOD (Recommended):**
Simply run the helper script from the root directory:
```bash
# Windows
start_server.bat

# Linux/Mac
./start_server.sh
```

**Alternative method:**
```bash
cd backend
python app.py
```

The API will be available at `http://localhost:5000`

**Step 2: Open the Frontend**
- Open `frontend/index.html` in your web browser
- Or use a local server:
```bash
cd frontend
python -m http.server 8000
```
Then visit `http://localhost:8000`

## 🎨 Usage

1. **Fill in your training data:**
   - Personal information (Age, Gender, Weight, Height)
   - Body metrics (BMI, Fat Percentage)
   - Workout details (Type, Duration, Frequency, Experience)
   - Heart rate data (Max, Average, Resting BPM)
   - Water intake

2. **Click "Predict Calories Burned"**

3. **View your prediction** displayed in the results card

4. **Switch languages** using the top-right button (English ⇄ Arabic)

## 🤖 ML Model Performance

| Metric | Linear Regression | Random Forest |
|--------|------------------|---------------|
| **MAE** | 30.27 | 35.97 |
| **RMSE** | 40.57 | 47.22 |
| **R² Score** | **0.9803** | 0.9733 |

**Winner:** Linear Regression (selected for deployment)

### Why Linear Regression Won?

For this specific dataset:
- Strong linear relationships between features and target
- Simpler model with better generalization
- Faster inference time
- Lower memory footprint

## 🔍 Troubleshooting

**1. "API Offline" Indicator**
If you see the red "API Offline" status in the top right:
- Ensure the backend server window is running.
- Restart the server using `start_server.bat`.

**2. Prediction Failed**
- Check if you entered valid numbers.
- Ensure the backend is running.

## 🛠️ Tech Stack

**Machine Learning:**
- Python 3.8+
- Pandas & NumPy (data manipulation)
- Scikit-learn (ML algorithms)
- Seaborn & Matplotlib (visualization)

**Backend:**
- Flask (web framework)
- Flask-CORS (cross-origin support)
- Joblib (model serialization)

**Frontend:**
- HTML5
- CSS3 (with glassmorphism & gradients)
- Vanilla JavaScript (ES6+)
- **New:** Live API Health Check & One-Click Launch

## 📈 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
```http
GET /
```
**Response:**
```json
{
  "status": "online",
  "message": "Gym Training Calories Prediction API",
  "version": "1.0.0"
}
```

#### 2. Predict Calories
```http
POST /predict
Content-Type: application/json
```
**Request Body:**
```json
{
  "Age": 28,
  "Gender": "Male",
  "Weight (kg)": 75,
  "Height (m)": 1.75,
  "Max_BPM": 180,
  "Avg_BPM": 145,
  "Resting_BPM": 65,
  "Session_Duration (hours)": 1.2,
  "Workout_Type": "Cardio",
  "Fat_Percentage": 18,
  "Water_Intake (liters)": 2.5,
  "Workout_Frequency (days/week)": 4,
  "Experience_Level": 2,
  "BMI": 24.5
}
```
**Response:**
```json
{
  "success": true,
  "predicted_calories": 876.34,
  "input": { ... }
}
```

#### 3. Model Information
```http
GET /model-info
```

## 🌍 Internationalization

The application supports:
- **English** (default, LTR)
- **Arabic** (RTL layout)

Switch languages using the button in the top-right corner.

## 📝 Future Improvements

- [ ] Add user authentication
- [ ] Store prediction history
- [ ] Implement data visualization dashboard
- [ ] Add more ML models (XGBoost, Neural Networks)
- [ ] Deploy to cloud (AWS, Azure, Heroku)
- [ ] Add mobile app version
- [ ] Implement real-time heart rate tracking
- [ ] Add nutrition recommendations

## 👨‍💻 Development

### Project Timeline
- **Data Analysis:** Understanding features and relationships
- **Preprocessing:** Handling encoding and scaling
- **Model Training:** Comparing algorithms
- **Backend Development:** Flask API with model integration
- **Frontend Development:** Bilingual UI with premium design
- **Testing:** End-to-end validation

### Key Decisions
1. **Linear Regression over Random Forest** - Better performance on this dataset
2. **Flask for Backend** - Lightweight and perfect for ML APIs
3. **Vanilla JS** - No framework overhead, faster load times
4. **Dark Theme** - Modern and reduces eye strain
5. **Bilingual Support** - Accessible to wider audience

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Dataset: Gym Members Exercise Tracking
- Inspiration: Real-world fitness tracking needs
- Tools: Scikit-learn, Flask, Modern CSS techniques

## 📞 Contact

For questions or suggestions, please open an issue in the repository.

---

**Made with ❤️ using Machine Learning**
