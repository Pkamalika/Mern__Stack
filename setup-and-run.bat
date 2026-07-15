@echo off
echo ========================================
echo Setting up MERN College Management System
echo ========================================

echo.
echo Installing Backend Dependencies...
cd reactwithvite\backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies!
    pause
    exit /b 1
)

echo.
echo Installing Frontend Dependencies...
cd ..\collegemanagement
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Setup Complete! Starting the application...
echo ========================================

echo.
echo Starting Backend Server (Port 5000)...
cd ..\backend
start "Backend Server" cmd /k "npm run dev"

echo.
echo Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo.
echo Starting Frontend Server (Port 5173)...
cd ..\collegemanagement
start "Frontend Server" cmd /k "npm run dev"

echo.
echo ========================================
echo Application is starting up!
echo ========================================
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Both servers are running in separate windows.
echo Close this window when done.
echo ========================================

pause