@echo off
echo ========================================
echo Testing Login Functionality
echo ========================================

echo.
echo 1. Starting frontend server...
cd reactwithvite\collegemanagement
start "Frontend" cmd /k "npm run dev"

echo.
echo 2. Waiting for server to start...
timeout /t 5 /nobreak > nul

echo.
echo 3. Opening browser...
start http://localhost:5173

echo.
echo ========================================
echo Login Test Instructions:
echo ========================================
echo.
echo Use these credentials to test login:
echo.
echo USER LOGIN:
echo Email: user@college.com
echo Password: user123
echo.
echo ADMIN LOGIN:
echo Email: admin@college.com  
echo Password: admin123
echo.
echo After login, you should be redirected to:
echo - User: Home page with navigation
echo - Admin: Dashboard with admin panel
echo ========================================

pause