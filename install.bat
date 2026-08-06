n@echo off
echo ========================================
echo  SCMS - Supply Chain Management System
echo  Setup Script for Windows
echo ========================================
echo.

echo [1/4] Installing backend dependencies...
cd backend-project
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo [2/4] Installing frontend dependencies...
cd ..\frontend-project
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo ========================================
echo  Installation Complete!
echo ========================================
echo.
echo NEXT STEPS:
echo 1. Setup MySQL database using: backend-project/database.sql
echo 2. Edit backend-project/.env with your MySQL password
echo 3. Run: start-backend.bat  (in backend-project folder)
echo 4. Run: start-frontend.bat (in frontend-project folder)
echo 5. Open http://localhost:5173 in your browser
echo.
echo Default login: admin / admin123
echo.
pause
