import React from 'react';
import AdminNavbar from '../Components/AdminNavbar';

export default function Reports() {
  const handleView = (reportType) => {
    alert(`Viewing ${reportType} report`);
  };

  const handleDownload = (reportType) => {
    alert(`Downloading ${reportType} report`);
  };

  return (
    <div className="admin-page">
      <AdminNavbar />
      <div className="admin-main">
        <div className="admin-content">
        <div className="page-header">
          <h1>📊 System Reports</h1>
        </div>
        
        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-info">
              <h3>Monthly Growth</h3>
              <p>+15.2%</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>Active Users</h3>
              <p>1,247</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-info">
              <h3>Course Completion</h3>
              <p>89.5%</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-info">
              <h3>Satisfaction Rate</h3>
              <p>4.8/5</p>
            </div>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Report Type</th>
                <th>Generated</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Student Performance</td>
                <td>2024-01-15</td>
                <td><span className="status-badge active">Ready</span></td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-edit" onClick={() => handleView('Student Performance')}>View</button>
                    <button className="btn-primary" onClick={() => handleDownload('Student Performance')}>Download</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td>Faculty Analytics</td>
                <td>2024-01-14</td>
                <td><span className="status-badge active">Ready</span></td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-edit" onClick={() => handleView('Faculty Analytics')}>View</button>
                    <button className="btn-primary" onClick={() => handleDownload('Faculty Analytics')}>Download</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td>System Usage</td>
                <td>2024-01-13</td>
                <td><span className="status-badge inactive">Processing</span></td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-edit" disabled>View</button>
                    <button className="btn-primary" disabled>Download</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        </div>
      </div>
    </div>
  );
}