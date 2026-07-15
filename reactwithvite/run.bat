@echo off
echo ========================================
echo    College Management System
echo ========================================
echo.

echo Killing any existing Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Starting Backend Server...
cd backend
start "Backend" cmd /k "echo Backend Server Starting... && node server.js"
timeout /t 5 /nobreak >nul

echo Starting Frontend Server...
cd ..\collegemanagement
start "Frontend" cmd /k "echo Frontend Server Starting... && npm run dev"

echo.
echo ========================================
echo Servers are starting...
echo.
echo Backend API: http://localhost:5000
echo Frontend:    http://localhost:5173
echo Admin Panel:  http://localhost:5173/admin
echo.
echo LOGIN CREDENTIALS:
echo.
echo ADMIN LOGIN:
echo Email: suryasekar626@gmail.com
echo Password: surya@123
echo.
echo USER LOGIN:
echo Email: test@college.edu
echo Password: test123
echo.
echo ========================================
echo.
echo Wait for both servers to start, then open:
echo http://localhost:5173
echo.
pause