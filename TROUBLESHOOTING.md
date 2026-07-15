# MERN College Management System - Troubleshooting Guide

## Quick Start Instructions

### First Time Setup:
1. Double-click `setup-and-run.bat` - This will install all dependencies and start both servers
2. Wait for both servers to start (Backend on port 5000, Frontend on port 5173)
3. Open your browser and go to: http://localhost:5173

### Daily Use:
1. Double-click `quick-start.bat` - This starts both servers without reinstalling dependencies
2. Open your browser and go to: http://localhost:5173

## Common Issues and Solutions

### Issue 1: "npm is not recognized"
**Solution:** Install Node.js from https://nodejs.org/
- Download the LTS version
- Install with default settings
- Restart your computer
- Try running the setup script again

### Issue 2: Port already in use
**Solution:** 
- Close any existing Node.js processes in Task Manager
- Or change ports in the configuration files:
  - Backend: Change PORT in `.env` file
  - Frontend: Change port in `vite.config.js`

### Issue 3: Database connection issues
**Solution:**
- Check your internet connection
- Verify MongoDB Atlas credentials in backend/.env file
- The app will continue to work without database for frontend testing

### Issue 4: Frontend not loading
**Solution:**
- Make sure both servers are running
- Check if http://localhost:5173 opens in browser
- Clear browser cache and try again

### Issue 5: API calls failing
**Solution:**
- Ensure backend server is running on port 5000
- Check browser console for error messages
- Verify API_BASE_URL in frontend/src/services/api.js

## Manual Commands (if batch files don't work)

### Backend Setup:
```bash
cd reactwithvite/backend
npm install
npm run dev
```

### Frontend Setup:
```bash
cd reactwithvite/collegemanagement  
npm install
npm run dev
```

## Default Login Credentials
- User Login: Use the signup form to create an account
- Admin Login: Check backend seed files for admin credentials

## Project Structure
```
My_mern-project/
├── reactwithvite/
│   ├── backend/          # Express.js API server
│   └── collegemanagement/ # React frontend
├── setup-and-run.bat     # First time setup
└── quick-start.bat       # Daily startup
```

## Support
If you continue to have issues:
1. Check the console output in both server windows
2. Look for error messages in browser developer tools (F12)
3. Ensure all dependencies are properly installed