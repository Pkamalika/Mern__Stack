@echo off
echo ========================================
echo Starting MERN College Management System
echo ========================================

echo.
echo Starting Backend Server...
cd reactwithvite\backend
start "Backend Server" cmd /k "npm run dev"

echo.
echo Starting Frontend Server...
cd ..\collegemanagement
start "Frontend Server" cmd /k "npm run dev"

echo.
echo ========================================
echo Application Started!
echo ========================================
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Both servers are running in separate windows.
echo ========================================

timeout /t 3 /nobreak > nul