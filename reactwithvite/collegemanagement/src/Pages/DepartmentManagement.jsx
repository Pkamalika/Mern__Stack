import React, { useState, useEffect } from 'react';
import AdminNavbar from '../Components/AdminNavbar';
import { departmentAPI } from '../services/api';

export default function DepartmentManagement() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', icon: '', students: '', faculty: '', placement: '' });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const response = await departmentAPI.getAll();
      if (response.success) {
        setDepartments(response.data);
      }
    } catch (error) {
      console.error('Error loading departments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        console.log('Updating department:', editingId, formData);
        const response = await departmentAPI.update(editingId, formData);
        console.log('Update response:', response);
        if (response.success) {
          loadDepartments();
          setShowForm(false);
          setFormData({ name: '', description: '', icon: '', students: '', faculty: '', placement: '' });
          setEditingId(null);
        } else {
          alert('Failed to update: ' + response.message);
        }
      } else {
        const response = await departmentAPI.create(formData);
        if (response.success) {
          loadDepartments();
          setShowForm(false);
          setFormData({ name: '', description: '', icon: '', students: '', faculty: '', placement: '' });
          setEditingId(null);
        } else {
          alert('Failed to create: ' + response.message);
        }
      }
    } catch (error) {
      console.error('Error submitting department:', error);
      alert('Error: ' + error.message);
    }
  };

  const handleEdit = (dept) => {
    setFormData({
      name: dept.name,
      description: dept.description,
      icon: dept.icon,
      students: dept.students,
      faculty: dept.faculty,
      placement: dept.placement
    });
    setEditingId(dept._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        console.log('Deleting department:', id);
        const response = await departmentAPI.delete(id);
        console.log('Delete response:', response);
        if (response.success) {
          loadDepartments();
        } else {
          alert('Failed to delete: ' + response.message);
        }
      } catch (error) {
        console.error('Error deleting department:', error);
        alert('Error: ' + error.message);
      }
    }
  };

  return (
    <div className="admin-page">
      <AdminNavbar />
      <div className="admin-content">
        <div className="page-header">
          <h1>🏢 Department Management</h1>
          <button className="btn-primary" onClick={() => { setShowForm(true); setEditingId(null); setFormData({ name: '', description: '', icon: '', students: '', faculty: '', placement: '' }); }}>+ Add Department</button>
        </div>

        {showForm && (
          <div className="contact-wrapper">
            <div className="contact-box">
              <h2 className="title">{editingId ? 'Edit Department' : 'Add Department'}</h2>
              <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Department Name" className="form-control" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                <textarea name="description" placeholder="Description" className="form-control" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
                <input type="text" name="icon" placeholder="Icon (emoji)" className="form-control" value={formData.icon} onChange={(e) => setFormData({...formData, icon: e.target.value})} required />
                <input type="text" name="students" placeholder="Students (e.g., 800+)" className="form-control" value={formData.students} onChange={(e) => setFormData({...formData, students: e.target.value})} required />
                <input type="text" name="faculty" placeholder="Faculty (e.g., 25)" className="form-control" value={formData.faculty} onChange={(e) => setFormData({...formData, faculty: e.target.value})} required />
                <input type="text" name="placement" placeholder="Placement (e.g., 98%)" className="form-control" value={formData.placement} onChange={(e) => setFormData({...formData, placement: e.target.value})} required />
                <div className="profile-actions">
                  <button type="submit" className="btn-primary">{editingId ? 'Update' : 'Add'}</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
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
                  <th>Description</th>
                  <th>Students</th>
                  <th>Faculty</th>
                  <th>Placement</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {departments.map(dept => (
                  <tr key={dept._id}>
                    <td>{dept.icon} {dept.name}</td>
                    <td>{dept.description.substring(0, 50)}...</td>
                    <td>{dept.students}</td>
                    <td>{dept.faculty}</td>
                    <td>{dept.placement}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-edit" onClick={() => handleEdit(dept)}>Edit</button>
                        <button className="btn-delete" onClick={() => handleDelete(dept._id)}>Delete</button>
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
