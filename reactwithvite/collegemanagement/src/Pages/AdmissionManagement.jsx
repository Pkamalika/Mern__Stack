import React, { useState, useEffect } from 'react';
import AdminNavbar from '../Components/AdminNavbar';
import { admissionAPI } from '../services/api';

export default function AdmissionManagement() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    setLoading(true);
    try {
      const response = await admissionAPI.getAll();
      if (response.success) {
        setApplications(response.data);
      }
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await admissionAPI.update(id, { status: newStatus });
      if (response.success) {
        loadApplications();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleView = (application) => {
    alert(`Viewing application for ${application.name}\nCourse: ${application.course}\nScore: ${application.score}`);
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'Approved': return 'status-badge active';
      case 'Rejected': return 'status-badge inactive';
      default: return 'status-badge';
    }
  };

  return (
    <div className="admin-page">
      <AdminNavbar />
      <div className="admin-main">
        <div className="admin-content">
          <div className="page-header">
            <h1>📋 Admission Management</h1>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginBottom: '40px'}}>
            <div className="admin-stats">
              <div className="stat-card">
                <div className="stat-icon">📝</div>
                <div className="stat-info">
                  <h3>Total Applications</h3>
                  <p>{applications.length}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <h3>Approved</h3>
                  <p>{applications.filter(app => app.status === 'Approved').length}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>Pending</h3>
                  <p>{applications.filter(app => app.status === 'Pending').length}</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">❌</div>
                <div className="stat-info">
                  <h3>Rejected</h3>
                  <p>{applications.filter(app => app.status === 'Rejected').length}</p>
                </div>
              </div>
            </div>
            
            <div className="admin-table-container" style={{padding: '30px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(45deg, #4facfe, #00c9ff)'}}></div>
              <h3 style={{marginBottom: '25px', color: '#333', fontSize: '1.4rem', fontWeight: '700'}}>📊 Application Status</h3>
              <div style={{position: 'relative', width: '220px', height: '220px', margin: '0 auto 25px'}}>
                <div 
                  style={{
                    width: '220px',
                    height: '220px',
                    borderRadius: '50%',
                    background: `conic-gradient(
                      from 0deg,
                      #27ae60 0deg ${(applications.filter(app => app.status === 'Approved').length / applications.length) * 360}deg,
                      #f39c12 ${(applications.filter(app => app.status === 'Approved').length / applications.length) * 360}deg ${((applications.filter(app => app.status === 'Approved').length + applications.filter(app => app.status === 'Pending').length) / applications.length) * 360}deg,
                      #e74c3c ${((applications.filter(app => app.status === 'Approved').length + applications.filter(app => app.status === 'Pending').length) / applications.length) * 360}deg 360deg
                    )`,
                    boxShadow: '0 15px 35px rgba(0,0,0,0.15), 0 5px 15px rgba(0,0,0,0.1)',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 20px 45px rgba(0,0,0,0.2), 0 8px 20px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15), 0 5px 15px rgba(0,0,0,0.1)';
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '120px',
                    height: '120px',
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderRadius: '50%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                    backdropFilter: 'blur(10px)'
                  }}>
                    <div style={{fontSize: '2rem', fontWeight: '800', color: '#333', marginBottom: '5px'}}>{applications.length}</div>
                    <div style={{fontSize: '0.9rem', color: '#666', fontWeight: '600'}}>Total</div>
                  </div>
                </div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 15px', backgroundColor: 'rgba(39,174,96,0.1)', borderRadius: '10px', border: '2px solid rgba(39,174,96,0.2)'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                    <div style={{width: '18px', height: '18px', backgroundColor: '#27ae60', borderRadius: '50%', boxShadow: '0 2px 8px rgba(39,174,96,0.3)'}}></div>
                    <span style={{fontSize: '15px', color: '#333', fontWeight: '600'}}>Approved</span>
                  </div>
                  <span style={{fontSize: '16px', color: '#27ae60', fontWeight: '700'}}>{applications.filter(app => app.status === 'Approved').length}</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 15px', backgroundColor: 'rgba(243,156,18,0.1)', borderRadius: '10px', border: '2px solid rgba(243,156,18,0.2)'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                    <div style={{width: '18px', height: '18px', backgroundColor: '#f39c12', borderRadius: '50%', boxShadow: '0 2px 8px rgba(243,156,18,0.3)'}}></div>
                    <span style={{fontSize: '15px', color: '#333', fontWeight: '600'}}>Pending</span>
                  </div>
                  <span style={{fontSize: '16px', color: '#f39c12', fontWeight: '700'}}>{applications.filter(app => app.status === 'Pending').length}</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 15px', backgroundColor: 'rgba(231,76,60,0.1)', borderRadius: '10px', border: '2px solid rgba(231,76,60,0.2)'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                    <div style={{width: '18px', height: '18px', backgroundColor: '#e74c3c', borderRadius: '50%', boxShadow: '0 2px 8px rgba(231,76,60,0.3)'}}></div>
                    <span style={{fontSize: '15px', color: '#333', fontWeight: '600'}}>Rejected</span>
                  </div>
                  <span style={{fontSize: '16px', color: '#e74c3c', fontWeight: '700'}}>{applications.filter(app => app.status === 'Rejected').length}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="admin-table-container">
            {loading ? (
              <div style={{textAlign: 'center', padding: '50px'}}>
                <p>Loading applications...</p>
              </div>
            ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Score</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => (
                  <tr key={app._id}>
                    <td>{app.name}</td>
                    <td>{app.email}</td>
                    <td>{app.phone}</td>
                    <td>{app.course}</td>
                    <td>{app.score}%</td>
                    <td>{app.appliedDate}</td>
                    <td>
                      <span className={getStatusBadgeClass(app.status)}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-edit" onClick={() => handleView(app)}>View</button>
                        <select 
                          value={app.status} 
                          onChange={(e) => handleStatusChange(app._id, e.target.value)}
                          style={{padding: '6px', borderRadius: '5px', border: '1px solid #ddd'}}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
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
    </div>
  );
}