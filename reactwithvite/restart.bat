@echo off
echo Stopping all Node.js processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Starting fresh servers...
cd backend
start "Backend Server" cmd /k "node server.js"
timeout /t 3 /nobreak >nul

cd ..\collegemanagement
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Servers restarted successfully!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
pause