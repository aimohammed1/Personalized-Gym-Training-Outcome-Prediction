@echo off
echo ============================================================
echo      AI FITNESS CALORIES PREDICTOR - LAUNCHER
echo ============================================================
echo.
echo [1/2] Starting Backend Server...
start "Gym Backend Server" cmd /k "cd backend && python app.py"
echo    - Waiting for server to initialize...
timeout /t 5 >nul

echo.
echo [2/2] Opening Frontend Application...
start frontend/index.html
echo.
echo ============================================================
echo    SUCCESS! The app should be open in your browser.
echo    Please keep the backend server window OPEN.
echo ============================================================
pause


