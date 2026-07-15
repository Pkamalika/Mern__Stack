import React, { useState, useEffect } from 'react';
import AdminNavbar from '../Components/AdminNavbar';
import { facultyAPI } from '../services/api';

export default function FacultyManagement() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    experience: '',
    department: '',
    image: '',
    email: '',
    specialization: ''
  });

  // Load faculty from backend
  useEffect(() => {
    loadFaculty();
  }, []);

  const loadFaculty = async () => {
    setLoading(true);
    try {
      const response = await facultyAPI.getAll();
      if (response.success) {
        setFaculty(response.data);
      } else {
        console.error('Failed to load faculty:', response.message);
      }
    } catch (error) {
      console.error('Error loading faculty:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setFormData({ name: '', position: '', experience: '', department: '', image: '', email: '', specialization: '' });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (member) => {
    setFormData({
      name: member.name,
      position: member.position,
      experience: member.experience,
      department: member.department,
      image: member.image,
      email: member.email,
      specialization: member.specialization
    });
    setEditingId(member._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this faculty member?')) {
      try {
        const response = await facultyAPI.delete(id);
        if (response.success) {
          loadFaculty(); // Reload the list
        } else {
          alert('Failed to delete faculty: ' + response.message);
        }
      } catch (error) {
        console.error('Error deleting faculty:', error);
        alert('Error deleting faculty');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const response = await facultyAPI.update(editingId, formData);
        if (response.success) {
          loadFaculty(); // Reload the list
        } else {
          alert('Failed to update faculty: ' + response.message);
          return;
        }
      } else {
        const response = await facultyAPI.create(formData);
        if (response.success) {
          loadFaculty(); // Reload the list
        } else {
          alert('Failed to add faculty: ' + response.message);
          return;
        }
      }
      setShowForm(false);
      setFormData({ name: '', position: '', experience: '', department: '', image: '', email: '', specialization: '' });
    } catch (error) {
      console.error('Error submitting faculty:', error);
      alert('Error submitting faculty');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="admin-page">
      <AdminNavbar />
      <div className="admin-content">
        <div className="page-header">
          <h1>👨🏫 Faculty Management</h1>
          <button className="btn-primary" onClick={handleAddNew}>+ Add New Faculty</button>
        </div>

        {showForm && (
          <div className="contact-wrapper">
            <div className="contact-box">
              <h2 className="title">{editingId ? 'Edit Faculty' : 'Add New Faculty'}</h2>
              <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Full Name" className="form-control" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email Address" className="form-control" value={formData.email} onChange={handleChange} required />
                <input type="text" name="position" placeholder="Position (e.g., Professor - CSE)" className="form-control" value={formData.position} onChange={handleChange} required />
                <input type="text" name="experience" placeholder="Experience (e.g., 10 Years)" className="form-control" value={formData.experience} onChange={handleChange} required />
                <select name="department" className="form-control" value={formData.department} onChange={handleChange} required>
                  <option value="">Select Department</option>
                  <option value="CSE">CSE</option>
                  <option value="IT">IT</option>
                  <option value="ECE">ECE</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="EEE">EEE</option>
                  <option value="Civil">Civil</option>
                </select>
                <input type="text" name="specialization" placeholder="Specialization" className="form-control" value={formData.specialization} onChange={handleChange} required />
                <input type="url" name="image" placeholder="Image URL" className="form-control" value={formData.image} onChange={handleChange} required />
                <div className="profile-actions">
                  <button type="submit" className="btn-primary">
                    {editingId ? 'Update Faculty' : 'Add Faculty'}
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="admin-table-container">
          {loading ? (
            <div style={{textAlign: 'center', padding: '50px'}}>
              <p>Loading faculty...</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Position</th>
                  <th>Department</th>
                  <th>Experience</th>
                  <th>Specialization</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {faculty.map(member => (
                  <tr key={member._id}>
                    <td>{member.name}</td>
                    <td>{member.email}</td>
                    <td><span className="role-badge faculty">{member.position}</span></td>
                    <td>{member.department}</td>
                    <td>{member.experience}</td>
                    <td>{member.specialization}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-edit" onClick={() => handleEdit(member)}>Edit</button>
                        <button className="btn-delete" onClick={() => handleDelete(member._id)}>Delete</button>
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