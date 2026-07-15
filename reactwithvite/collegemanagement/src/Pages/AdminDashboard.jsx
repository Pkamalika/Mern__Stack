import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavbar from '../Components/AdminNavbar';
import { userAPI, departmentAPI, facultyAPI, admissionAPI } from '../services/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ users: 125, departments: 6, faculty: 89, admissions: 245 });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [usersRes, deptsRes, facultyRes, admissionsRes] = await Promise.all([
        userAPI.getAll(),
        departmentAPI.getAll(),
        facultyAPI.getAll(),
        admissionAPI.getAll()
      ]);
      
      setStats({
        users: usersRes.success ? usersRes.data.length : 125,
        departments: deptsRes.success ? deptsRes.data.length : 6,
        faculty: facultyRes.success ? facultyRes.data.length : 89,
        admissions: admissionsRes.success ? admissionsRes.data.length : 245
      });
    } catch (error) {
      console.log('Using demo stats data');
    }
  };

  return (
    <div className="admin-page">
      <AdminNavbar />
      <div className="admin-main">
        <div className="admin-content">
          <div className="page-header">
            <h1>Dashboard</h1>
          </div>
          
          <div className="admin-stats">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <h3>Total Users</h3>
                <p>{stats.users}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🏢</div>
              <div className="stat-info">
                <h3>Departments</h3>
                <p>{stats.departments}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👨🏫</div>
              <div className="stat-info">
                <h3>Faculty</h3>
                <p>{stats.faculty}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📋</div>
              <div className="stat-info">
                <h3>Admissions</h3>
                <p>{stats.admissions}</p>
              </div>
            </div>
          </div>

          <div className="admin-quick-actions">
            <h2>Quick Actions</h2>
            <div className="action-grid">
              <div className="action-card" onClick={() => navigate('/admin/users')}>
                <h3>👥 User Management</h3>
                <p>Manage student and staff accounts</p>
              </div>
              <div className="action-card" onClick={() => navigate('/admin/departments')}>
                <h3>🏢 Department Management</h3>
                <p>Add, edit, or remove departments</p>
              </div>
              <div className="action-card" onClick={() => navigate('/admin/faculty')}>
                <h3>👨🏫 Faculty Management</h3>
                <p>Manage faculty members</p>
              </div>
              <div className="action-card" onClick={() => navigate('/admin/admissions')}>
                <h3>📋 Admissions</h3>
                <p>Manage admission applications</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
