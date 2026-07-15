import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../Pages/Login";
import AdminLogin from "../Pages/AdminLogin";
import Home from "../Pages/Home";
import Departments from "../Pages/Departments";
import Faculty from "../Pages/Faculty";
import Contact from "../Pages/Contact";
import Privacy from "../Pages/Privacy";
import Admissions from "../Pages/Admissions";
import AdminDashboard from "../Pages/AdminDashboard";
import UserManagement from "../Pages/UserManagement";
import DepartmentManagement from "../Pages/DepartmentManagement";
import FacultyManagement from "../Pages/FacultyManagement";
import AdmissionManagement from "../Pages/AdmissionManagement";
import AdminProfile from "../Pages/AdminProfile";
import Reports from "../Pages/Reports";
import ProtectedRoute from "../Components/ProtectedRoute";
import AdminProtectedRoute from "../Components/AdminProtectedRoute";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/test" element={<AdminDashboard />} />

        <Route
          path="/home"
          element={
            
              <Home />
          
          }
        />

        <Route
          path="/departments"
          element={
            <ProtectedRoute>
              <Departments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/faculty"
          element={
            <ProtectedRoute>
              <Faculty />
            </ProtectedRoute>
          }
        />

        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />

        <Route
          path="/privacy"
          element={
            <ProtectedRoute>
              <Privacy />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admissions"
          element={
            <ProtectedRoute>
              <Admissions />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <AdminProtectedRoute>
              <UserManagement />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/departments"
          element={
            <AdminProtectedRoute>
              <DepartmentManagement />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/faculty"
          element={
            <AdminProtectedRoute>
              <FacultyManagement />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/admissions"
          element={
            <AdminProtectedRoute>
              <AdmissionManagement />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/profile"
          element={
            <AdminProtectedRoute>
              <AdminProfile />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <AdminProtectedRoute>
              <Reports />
            </AdminProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
