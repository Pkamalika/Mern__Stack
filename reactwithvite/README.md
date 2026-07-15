# College Management System

A full-stack MERN application for college management with admin and user portals.

## Features
- User Authentication (Students/Faculty/Admin)
- Department Management
- Faculty Management
- Admission Management
- User Management
- Reports and Analytics
- Responsive Design

## Tech Stack
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas
- **Authentication**: JWT + bcrypt

## Quick Start

### Option 1: Automatic Setup (Recommended)
1. Double-click `start.bat` file
2. Wait for both servers to start
3. Open browser and go to: http://localhost:5173

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend
npm install
node server.js
```

#### Frontend Setup (in new terminal)
```bash
cd collegemanagement
npm install
npm run dev
```

## Login Credentials

### Admin Login
- Email: suryasekar626@gmail.com
- Password: surya@123
- URL: http://localhost:5173/admin

### User Login
- Any registered user can login
- URL: http://localhost:5173/login

## Database
- MongoDB Atlas is pre-configured
- Sample data is already seeded
- 42 Faculty members
- 16 Departments
- 10 Sample admissions
- Admin user created

## URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Admin Panel: http://localhost:5173/admin

## Project Structure
```
reactwithvite/
├── backend/           # Node.js backend
├── collegemanagement/ # React frontend
└── start.bat         # Startup script
```

## Troubleshooting
1. Make sure MongoDB Atlas IP is whitelisted
2. Check if ports 5000 and 5173 are available
3. Restart both servers if edit/delete not working
4. Clear browser cache if login issues occur