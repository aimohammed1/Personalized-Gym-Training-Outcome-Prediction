"""
Model Training Script
This script trains both Linear Regression and Random Forest models and exports the best one.
"""
import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline

print("="*60)
print("PERSONALIZED GYM TRAINING OUTCOME PREDICTION")
print("Model Training Pipeline")
print("="*60)

# Load the dataset
print("\n[1/6] Loading dataset...")
df = pd.read_csv('data/gym_members_exercise_tracking.csv')
print(f"✓ Dataset loaded: {df.shape[0]} samples, {df.shape[1]} features")

# Separate features and target
X = df.drop('Calories_Burned', axis=1)
y = df['Calories_Burned']

# Split the data
print("\n[2/6] Splitting data (80% train, 20% test)...")
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
print(f"✓ Training samples: {len(X_train)}")
print(f"✓ Testing samples: {len(X_test)}")

# Define Preprocessing
print("\n[3/6] Setting up preprocessing pipeline...")
num_features = ['Age', 'Weight (kg)', 'Height (m)', 'Max_BPM', 'Avg_BPM', 'Resting_BPM', 
                'Session_Duration (hours)', 'Fat_Percentage', 'Water_Intake (liters)', 
                'Workout_Frequency (days/week)', 'Experience_Level', 'BMI']
cat_features = ['Gender', 'Workout_Type']

preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), num_features),
        ('cat', OneHotEncoder(handle_unknown='ignore'), cat_features)
    ])
print("✓ Preprocessor configured")

# Train Linear Regression
print("\n[4/6] Training Linear Regression (baseline)...")
lr_pipeline = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('model', LinearRegression())
])
lr_pipeline.fit(X_train, y_train)
y_pred_lr = lr_pipeline.predict(X_test)

lr_mae = mean_absolute_error(y_test, y_pred_lr)
lr_rmse = np.sqrt(mean_squared_error(y_test, y_pred_lr))
lr_r2 = r2_score(y_test, y_pred_lr)

print("✓ Linear Regression Results:")
print(f"  - MAE:  {lr_mae:.2f}")
print(f"  - RMSE: {lr_rmse:.2f}")
print(f"  - R² Score: {lr_r2:.4f}")

# Train Random Forest
print("\n[5/6] Training Random Forest Regressor...")
rf_pipeline = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('model', RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1))
])
rf_pipeline.fit(X_train, y_train)
y_pred_rf = rf_pipeline.predict(X_test)

rf_mae = mean_absolute_error(y_test, y_pred_rf)
rf_rmse = np.sqrt(mean_squared_error(y_test, y_pred_rf))
rf_r2 = r2_score(y_test, y_pred_rf)

print("✓ Random Forest Results:")
print(f"  - MAE:  {rf_mae:.2f}")
print(f"  - RMSE: {rf_rmse:.2f}")
print(f"  - R² Score: {rf_r2:.4f}")

# Model Comparison
print("\n" + "="*60)
print("MODEL COMPARISON")
print("="*60)
print(f"{'Metric':<15} {'Linear Regression':<20} {'Random Forest':<20}")
print("-"*60)
print(f"{'MAE':<15} {lr_mae:<20.2f} {rf_mae:<20.2f}")
print(f"{'RMSE':<15} {lr_rmse:<20.2f} {rf_rmse:<20.2f}")
print(f"{'R² Score':<15} {lr_r2:<20.4f} {rf_r2:<20.4f}")
print("="*60)

# Determine winner
if rf_r2 > lr_r2:
    print("\n✓ Random Forest performs better (higher R² score)")
    winner = "Random Forest"
    winning_model = rf_pipeline
else:
    print("\n✓ Linear Regression performs better (higher R² score)")
    winner = "Linear Regression"
    winning_model = lr_pipeline

# Export model
print(f"\n[6/6] Exporting {winner} model...")
joblib.dump(winning_model, 'backend/model/calories_model.pkl')
print("✓ Model saved successfully to: backend/model/calories_model.pkl")

print("\n" + "="*60)
print("TRAINING COMPLETE!")
print("="*60)
print("\nWhy Random Forest typically performs better:")
print("- Captures non-linear relationships between features")
print("- Handles complex interactions (e.g., BPM × Duration)")
print("- More robust to outliers")
print("- Ensemble learning reduces overfitting")
print("="*60)






# أنا أبني نموذجًا يتنبأ بعدد السعرات المحروقة أثنا
# ء التمرين بناءً على خصائص المتدرّب ونوع وشدة التمرين.