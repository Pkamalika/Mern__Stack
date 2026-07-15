import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function AdminNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="admin-sidebar">
      <div className="admin-navbar">
        <div className="admin-nav-brand">
          <h2>🎓 Admin Panel</h2>
        </div>
      </div>
      
      <div className="admin-nav-links">
        <Link 
          to="/admin/dashboard" 
          className={`admin-nav-link ${isActive('/admin/dashboard') ? 'active' : ''}`}
        >
          🏠 Dashboard
        </Link>
        <Link 
          to="/admin/users" 
          className={`admin-nav-link ${isActive('/admin/users') ? 'active' : ''}`}
        >
          👥 Users
        </Link>
        <Link 
          to="/admin/departments" 
          className={`admin-nav-link ${isActive('/admin/departments') ? 'active' : ''}`}
        >
          🏢 Departments
        </Link>
        <Link 
          to="/admin/reports" 
          className={`admin-nav-link ${isActive('/admin/reports') ? 'active' : ''}`}
        >
          📊 Reports
        </Link>
        <Link 
          to="/admin/admissions" 
          className={`admin-nav-link ${isActive('/admin/admissions') ? 'active' : ''}`}
        >
          📋 Admissions
        </Link>
        <Link 
          to="/admin/profile" 
          className={`admin-nav-link ${isActive('/admin/profile') ? 'active' : ''}`}
        >
          👤 Profile
        </Link>
      </div>

      <div className="admin-logout-section">
        <button className="admin-logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
}