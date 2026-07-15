# Frontend-Backend Connection Test Guide

## Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Start backend server: `npm start` or `npm run dev`
4. Backend should run on: http://localhost:5000

## Frontend Setup
1. Navigate to frontend directory: `cd collegemanagement`
2. Install dependencies: `npm install`
3. Start frontend server: `npm run dev`
4. Frontend should run on: http://localhost:5173

## Test Connection
1. Open browser and go to: http://localhost:5173
2. Login as admin:
   - Email: admin@college.edu
   - Password: admin123
   - Role: admin

## CRUD Operations Available

### User Management (/admin/users)
- **Create**: Add new users with name, email, role, status, department, joinDate
- **Read**: View all users in a table format
- **Update**: Edit existing user information
- **Delete**: Remove users from the system

### Faculty Management (/admin/faculty)
- **Create**: Add new faculty with name, email, phone, department, designation, experience
- **Read**: View all faculty members
- **Update**: Edit faculty information
- **Delete**: Remove faculty members

### Department Management (/admin/departments)
- **Create**: Add new departments with name and description
- **Read**: View all departments
- **Update**: Edit department information
- **Delete**: Remove departments

## API Endpoints

### Authentication
- POST /api/auth/login - User login
- POST /api/auth/register - User registration

### User Management
- GET /api/auth/users - Get all users
- POST /api/auth/users - Create new user
- PUT /api/auth/users/:id - Update user
- DELETE /api/auth/users/:id - Delete user

### Faculty Management
- GET /api/faculty - Get all faculty
- POST /api/faculty - Create new faculty
- PUT /api/faculty/:id - Update faculty
- DELETE /api/faculty/:id - Delete faculty

### Department Management
- GET /api/departments - Get all departments
- POST /api/departments - Create new department
- PUT /api/departments/:id - Update department
- DELETE /api/departments/:id - Delete department

## Features Implemented
✅ Full CRUD operations for Users, Faculty, and Departments
✅ Backend API with MongoDB integration and fallback to in-memory storage
✅ Frontend components connected to backend APIs
✅ Error handling and loading states
✅ Admin authentication
✅ Responsive UI with proper form validation
✅ Real-time data updates after CRUD operations

## Database Fallback
The system works with or without MongoDB connection:
- If MongoDB is connected: Data is stored in the database
- If MongoDB is not available: Data is stored in memory (resets on server restart)