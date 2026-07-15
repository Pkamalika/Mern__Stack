import React, { useState } from 'react';
import AdminNavbar from '../Components/AdminNavbar';

export default function AdminProfile() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [profile, setProfile] = useState({
    name: user.name || 'Administrator',
    email: user.email || '',
    role: user.role === 'admin' ? 'System Administrator' : user.role,
    lastLogin: new Date().toLocaleString(),
    joinDate: user.joinDate || new Date().toISOString().split('T')[0],
    department: user.department || 'IT Administration',
    phone: user.phone || '',
    address: user.address || '',
    permissions: ['User Management', 'Department Management', 'System Settings', 'Reports', 'Financial Management', 'Academic Records', 'Security Management', 'Backup & Recovery']
  });
  const [showEditForm, setShowEditForm] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [editData, setEditData] = useState({});
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const handleEditProfile = () => {
    setEditData({ ...profile });
    setShowEditForm(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile({ ...editData });
    setShowEditForm(false);
    alert('Profile updated successfully!');
  };

  const handleChangePassword = () => {
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setShowPasswordForm(true);
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }
    setShowPasswordForm(false);
    alert('Password changed successfully!');
  };

  return (
    <div className="admin-page">
      <AdminNavbar />
      <div className="admin-main">
        <div className="admin-content">
        <div className="page-header">
          <h1>👤 Admin Profile</h1>
        </div>

        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-avatar">
              <div className="avatar-circle">
                👨‍💼
              </div>
            </div>
            
            <div className="profile-info">
              <h2>{profile.name}</h2>
              <p className="profile-role">{profile.role}</p>
              
              <div className="profile-details">
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{profile.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Department:</span>
                  <span className="detail-value">{profile.department}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">{profile.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Join Date:</span>
                  <span className="detail-value">{profile.joinDate}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Last Login:</span>
                  <span className="detail-value">{profile.lastLogin}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Address:</span>
                  <span className="detail-value">{profile.address}</span>
                </div>
              </div>

              <div className="permissions-section">
                <h3>Permissions</h3>
                <div className="permissions-list">
                  {profile.permissions.map((permission, index) => (
                    <span key={index} className="permission-badge">
                      {permission}
                    </span>
                  ))}
                </div>
              </div>

              <div className="profile-actions">
                <button className="btn-primary" onClick={handleEditProfile}>Edit Profile</button>
                <button className="btn-secondary" onClick={handleChangePassword}>Change Password</button>
              </div>
            </div>
          </div>
        </div>
        </div>

        {showEditForm && (
          <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000}}>
            <div style={{background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', borderRadius: '20px', padding: '40px', maxWidth: '500px', width: '90%', boxShadow: '0 20px 40px rgba(0,0,0,0.2)'}}>
              <h2 style={{textAlign: 'center', marginBottom: '30px', color: '#333'}}>Edit Profile</h2>
              <form onSubmit={handleSaveProfile}>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333'}}>Name</label>
                  <input 
                    type="text" 
                    value={editData.name || ''} 
                    onChange={(e) => setEditData({...editData, name: e.target.value})} 
                    required 
                    style={{width: '100%', padding: '12px', border: '2px solid rgba(79,172,254,0.2)', borderRadius: '10px', fontSize: '16px'}}
                  />
                </div>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333'}}>Email</label>
                  <input 
                    type="email" 
                    value={editData.email || ''} 
                    onChange={(e) => setEditData({...editData, email: e.target.value})} 
                    required 
                    style={{width: '100%', padding: '12px', border: '2px solid rgba(79,172,254,0.2)', borderRadius: '10px', fontSize: '16px'}}
                  />
                </div>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333'}}>Phone</label>
                  <input 
                    type="tel" 
                    value={editData.phone || ''} 
                    onChange={(e) => setEditData({...editData, phone: e.target.value})} 
                    required 
                    style={{width: '100%', padding: '12px', border: '2px solid rgba(79,172,254,0.2)', borderRadius: '10px', fontSize: '16px'}}
                  />
                </div>
                <div style={{marginBottom: '30px'}}>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333'}}>Address</label>
                  <input 
                    type="text" 
                    value={editData.address || ''} 
                    onChange={(e) => setEditData({...editData, address: e.target.value})} 
                    required 
                    style={{width: '100%', padding: '12px', border: '2px solid rgba(79,172,254,0.2)', borderRadius: '10px', fontSize: '16px'}}
                  />
                </div>
                <div style={{display: 'flex', gap: '15px', justifyContent: 'center'}}>
                  <button type="submit" className="btn-primary">Save Changes</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowEditForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showPasswordForm && (
          <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000}}>
            <div style={{background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', borderRadius: '20px', padding: '40px', maxWidth: '500px', width: '90%', boxShadow: '0 20px 40px rgba(0,0,0,0.2)'}}>
              <h2 style={{textAlign: 'center', marginBottom: '30px', color: '#333'}}>Change Password</h2>
              <form onSubmit={handleSavePassword}>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333'}}>Current Password</label>
                  <input 
                    type="password" 
                    value={passwordData.currentPassword} 
                    onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})} 
                    required 
                    style={{width: '100%', padding: '12px', border: '2px solid rgba(79,172,254,0.2)', borderRadius: '10px', fontSize: '16px'}}
                  />
                </div>
                <div style={{marginBottom: '20px'}}>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333'}}>New Password</label>
                  <input 
                    type="password" 
                    value={passwordData.newPassword} 
                    onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})} 
                    required 
                    minLength="6"
                    style={{width: '100%', padding: '12px', border: '2px solid rgba(79,172,254,0.2)', borderRadius: '10px', fontSize: '16px'}}
                  />
                </div>
                <div style={{marginBottom: '30px'}}>
                  <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333'}}>Confirm New Password</label>
                  <input 
                    type="password" 
                    value={passwordData.confirmPassword} 
                    onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})} 
                    required 
                    minLength="6"
                    style={{width: '100%', padding: '12px', border: '2px solid rgba(79,172,254,0.2)', borderRadius: '10px', fontSize: '16px'}}
                  />
                </div>
                <div style={{display: 'flex', gap: '15px', justifyContent: 'center'}}>
                  <button type="submit" className="btn-primary">Change Password</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowPasswordForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}