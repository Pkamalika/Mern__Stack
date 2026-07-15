@echo off
echo Starting College Management System...
echo.

echo Installing backend dependencies...
cd backend
call npm install
echo.

echo Installing frontend dependencies...
cd ..\collegemanagement
call npm install
echo.

echo Starting backend server...
cd ..\backend
start "Backend Server" cmd /k "node server.js"
timeout /t 3 /nobreak >nul

echo Starting frontend development server...
cd ..\collegemanagement
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press any key to exit...
pause >nul