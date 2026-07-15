import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { departmentAPI } from "../services/api";

export default function Departments() {
  const [departments, setDepartments] = useState([
    {
      _id: '1',
      name: 'Computer Science & Engineering',
      description: 'Leading department in software development, AI, machine learning, and cutting-edge technology research.',
      icon: '💻',
      students: 450,
      faculty: 25,
      placement: '95%'
    },
    {
      _id: '2',
      name: 'Information Technology',
      description: 'Focused on IT infrastructure, cybersecurity, database management, and enterprise solutions.',
      icon: '🌐',
      students: 380,
      faculty: 20,
      placement: '92%'
    },
    {
      _id: '3',
      name: 'Electronics & Communication',
      description: 'Specializing in telecommunications, embedded systems, VLSI design, and signal processing.',
      icon: '📡',
      students: 320,
      faculty: 18,
      placement: '88%'
    },
    {
      _id: '4',
      name: 'Mechanical Engineering',
      description: 'Excellence in manufacturing, robotics, automotive engineering, and thermal systems.',
      icon: '⚙️',
      students: 400,
      faculty: 22,
      placement: '85%'
    },
    {
      _id: '5',
      name: 'Electrical Engineering',
      description: 'Power systems, renewable energy, control systems, and electrical machine design.',
      icon: '⚡',
      students: 280,
      faculty: 16,
      placement: '87%'
    },
    {
      _id: '6',
      name: 'Civil Engineering',
      description: 'Infrastructure development, construction management, environmental engineering, and urban planning.',
      icon: '🏗️',
      students: 350,
      faculty: 19,
      placement: '82%'
    }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const result = await departmentAPI.getAll();
        if (result.success) {
          setDepartments(result.data);
        }
      } catch (error) {
        console.log('Using demo departments data');
      }
    };
    
    fetchDepartments();
  }, []);

  return (
    <>
      <Navbar />

      <div className="dept-hero">
        <div className="dept-hero-content">
          <h1 className="dept-title">Our Academic Departments <i className="fas fa-building"></i></h1>
          <p className="dept-subtitle">Specialized departments with cutting-edge curriculum, world-class faculty, and state-of-the-art facilities</p>
        </div>
      </div>

      <div className="dept-container">
        {loading ? (
          <div style={{gridColumn: '1 / -1', textAlign: 'center', padding: '60px'}}>
            <div className="loading" style={{margin: '0 auto 20px'}}></div>
            <p>Loading departments...</p>
          </div>
        ) : (
          departments.map(dept => (
            <div key={dept._id} className="dept-card glass-card glow-on-hover">
              <div className="dept-content">
                <div className="dept-icon">{dept.icon}</div>
                <h3>{dept.name}</h3>
                <p>{dept.description}</p>
                <div className="dept-stats">
                  <span>👥 Students: {dept.students}</span>
                  <span>👨🏫 Faculty: {dept.faculty}</span>
                  <span>📊 Placement: {dept.placement}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Footer />
    </>
  );
}
