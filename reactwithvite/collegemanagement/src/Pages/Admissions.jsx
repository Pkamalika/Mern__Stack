import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

export default function Admissions() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    category: '',
    marks: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Application submitted successfully!');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Navbar />
      
      <section className="hero">
        <h1>Student Admissions <i className="fas fa-user-graduate"></i></h1>
        <p>Join Bluestone College and shape your engineering future with us</p>
      </section>

      <h1 className="page-title">Admission Process</h1>
      
      <section className="card-section">
        <div className="card">
          <div className="card-icon">📝</div>
          <h3>Step 1: Application</h3>
          <p>Fill out the online application form with your personal and academic details. Ensure all information is accurate and complete.</p>
        </div>
        
        <div className="card">
          <div className="card-icon">📋</div>
          <h3>Step 2: Documents</h3>
          <p>Submit required documents including mark sheets, certificates, and identity proof for verification.</p>
        </div>
        
        <div className="card">
          <div className="card-icon">✅</div>
          <h3>Step 3: Selection</h3>
          <p>Merit-based selection process followed by counseling and seat allocation based on your preferences.</p>
        </div>
      </section>

      <section className="contact-wrapper">
        <div className="contact-box">
          <h2 className="title">Apply Now</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
            
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
            
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              className="form-control"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            
            <select
              name="course"
              className="form-control"
              value={formData.course}
              onChange={handleChange}
              required
            >
              <option value="">Select Course</option>
              <option value="computer-science">Computer Science Engineering (CSE)</option>
              <option value="information-technology">Information Technology (IT)</option>
              <option value="ai-data-science">Artificial Intelligence & Data Science</option>
              <option value="electronics-communication">Electronics & Communication</option>
              <option value="electrical-electronics">Electrical & Electronics Engineering</option>
              <option value="mechanical">Mechanical Engineering</option>
              <option value="civil">Civil Engineering</option>
              <option value="biomedical">Biomedical Engineering</option>
              <option value="aerospace">Aerospace Engineering</option>
              <option value="cyber-security">Cyber Security</option>
              <option value="chemical">Chemical Engineering</option>
              <option value="agricultural">Agricultural Engineering</option>
              <option value="industrial">Industrial Engineering</option>
              <option value="marine">Marine Engineering</option>
              <option value="petroleum">Petroleum Engineering</option>
              <option value="textile">Textile Engineering</option>
            </select>
            
            <select
              name="category"
              className="form-control"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="general">General</option>
              <option value="obc">OBC</option>
              <option value="sc">SC</option>
              <option value="st">ST</option>
            </select>
            
            <input
              type="number"
              name="marks"
              placeholder="12th Grade Percentage"
              className="form-control"
              value={formData.marks}
              onChange={handleChange}
              min="0"
              max="100"
              required
            />
            
            <button type="submit" className="btn">Submit Application</button>
          </form>
        </div>
      </section>

      <h1 className="page-title">Courses Offered</h1>
      
      <section className="dept-container">
        <div className="dept-card">
          <div className="dept-content">
            <div className="dept-icon">💻</div>
            <h3>Computer Science Engineering</h3>
            <p>Learn programming, software development, AI, and cutting-edge technologies.</p>
            <div className="dept-stats">
              <span>4 Years Duration</span>
              <span>120 Seats Available</span>
            </div>
          </div>
        </div>

        <div className="dept-card">
          <div className="dept-content">
            <div className="dept-icon">⚙️</div>
            <h3>Mechanical Engineering</h3>
            <p>Master the principles of mechanics, thermodynamics, and manufacturing.</p>
            <div className="dept-stats">
              <span>4 Years Duration</span>
              <span>90 Seats Available</span>
            </div>
          </div>
        </div>

        <div className="dept-card">
          <div className="dept-content">
            <div className="dept-icon">⚡</div>
            <h3>Electrical Engineering</h3>
            <p>Study power systems, electronics, and electrical circuit design.</p>
            <div className="dept-stats">
              <span>4 Years Duration</span>
              <span>80 Seats Available</span>
            </div>
          </div>
        </div>

        <div className="dept-card">
          <div className="dept-content">
            <div className="dept-icon">🏗️</div>
            <h3>Civil Engineering</h3>
            <p>Design and build infrastructure, buildings, and transportation systems.</p>
            <div className="dept-stats">
              <span>4 Years Duration</span>
              <span>70 Seats Available</span>
            </div>
          </div>
        </div>
      </section>

      <section className="card-section">
        <div className="card">
          <div className="card-icon">📚</div>
          <h3>Eligibility Criteria</h3>
          <p>Minimum 60% in 12th grade with Physics, Chemistry, and Mathematics. Valid entrance exam score required.</p>
        </div>
        
        <div className="card">
          <div className="card-icon">💰</div>
          <h3>Fee Structure</h3>
          <p>Affordable fee structure with scholarship opportunities for meritorious and economically disadvantaged students.</p>
        </div>
        
        <div className="card">
          <div className="card-icon">📅</div>
          <h3>Important Dates</h3>
          <p>Application starts: June 1st | Last date: July 15th | Counseling: August 1st-15th</p>
        </div>
      </section>

      <Footer />
    </>
  );
}