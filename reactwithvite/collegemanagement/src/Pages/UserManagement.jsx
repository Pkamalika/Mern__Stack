import React, { useState, useEffect } from 'react';
import AdminNavbar from '../Components/AdminNavbar';
import { userAPI } from '../services/api';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user', status: 'Active', department: '', joinDate: '' });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await userAPI.getAll();
      if (response.success) {
        setUsers(response.data);
      }
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        console.log('Updating user:', editingUser, formData);
        const response = await userAPI.update(editingUser, formData);
        console.log('Update response:', response);
        if (response.success) {
          loadUsers();
          setShowAddForm(false);
          setShowEditForm(false);
          setFormData({ name: '', email: '', password: '', role: 'user', status: 'Active', department: '', joinDate: '' });
          setEditingUser(null);
        } else {
          alert('Failed to update: ' + response.message);
        }
      } else {
        const response = await userAPI.create(formData);
        if (response.success) {
          loadUsers();
          setShowAddForm(false);
          setShowEditForm(false);
          setFormData({ name: '', email: '', password: '', role: 'user', status: 'Active', department: '', joinDate: '' });
          setEditingUser(null);
        } else {
          alert('Failed to create: ' + response.message);
        }
      }
    } catch (error) {
      console.error('Error submitting user:', error);
      alert('Error: ' + error.message);
    }
  };

  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      department: user.department || '',
      joinDate: user.joinDate || '',
      password: ''
    });
    setEditingUser(user._id);
    setShowEditForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        console.log('Deleting user:', id);
        const response = await userAPI.delete(id);
        console.log('Delete response:', response);
        if (response.success) {
          loadUsers();
        } else {
          alert('Failed to delete: ' + response.message);
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error: ' + error.message);
      }
    }
  };

  return (
    <div className="admin-page">
      <AdminNavbar />
      <div className="admin-content">
        <div className="page-header">
          <h1>👥 User Management</h1>
          <button className="btn-primary" onClick={() => { setShowAddForm(true); setEditingUser(null); setFormData({ name: '', email: '', password: '', role: 'user', status: 'Active', department: '', joinDate: '' }); }}>+ Add User</button>
        </div>

        {(showAddForm || showEditForm) && (
          <div className="contact-wrapper">
            <div className="contact-box">
              <h2 className="title">{editingUser ? 'Edit User' : 'Add User'}</h2>
              <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" className="form-control" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                <input type="email" placeholder="Email" className="form-control" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                {!editingUser && <input type="password" placeholder="Password" className="form-control" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />}
                <select className="form-control" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} required>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                  <option value="staff">Staff</option>
                </select>
                <select className="form-control" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} required>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <input type="text" placeholder="Department" className="form-control" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} />
                <input type="date" placeholder="Join Date" className="form-control" value={formData.joinDate} onChange={(e) => setFormData({...formData, joinDate: e.target.value})} />
                <div className="profile-actions">
                  <button type="submit" className="btn-primary">{editingUser ? 'Update' : 'Add'}</button>
                  <button type="button" className="btn-secondary" onClick={() => { setShowAddForm(false); setShowEditForm(false); }}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="admin-table-container">
          {loading ? (
            <div style={{textAlign: 'center', padding: '50px'}}><p>Loading...</p></div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Join Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td><span className={`role-badge ${user.role}`}>{user.role}</span></td>
                    <td>{user.department}</td>
                    <td><span className={`status-badge ${user.status?.toLowerCase()}`}>{user.status}</span></td>
                    <td>{user.joinDate}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-edit" onClick={() => handleEdit(user)}>Edit</button>
                        <button className="btn-delete" onClick={() => handleDelete(user._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
