import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { facultyAPI } from "../services/api";

export default function Faculty() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [facultyData, setFacultyData] = useState([
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      position: "Professor & HOD",
      department: "CSE",
      specialization: "Artificial Intelligence",
      experience: "15 years",
      email: "sarah.johnson@college.edu",
      image: "https://images.unsplash.com/photo-1494790108755-2616c9c0e0c5?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Prof. Michael Chen",
      position: "Associate Professor",
      department: "CSE",
      specialization: "Machine Learning",
      experience: "12 years",
      email: "michael.chen@college.edu",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      position: "Professor",
      department: "IT",
      specialization: "Cybersecurity",
      experience: "18 years",
      email: "emily.rodriguez@college.edu",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Prof. David Kumar",
      position: "Assistant Professor",
      department: "ECE",
      specialization: "VLSI Design",
      experience: "8 years",
      email: "david.kumar@college.edu",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      position: "Professor & HOD",
      department: "Mechanical",
      specialization: "Robotics",
      experience: "20 years",
      email: "lisa.thompson@college.edu",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 6,
      name: "Prof. James Wilson",
      position: "Associate Professor",
      department: "EEE",
      specialization: "Power Systems",
      experience: "14 years",
      email: "james.wilson@college.edu",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 7,
      name: "Dr. Maria Garcia",
      position: "Professor",
      department: "Civil",
      specialization: "Structural Engineering",
      experience: "16 years",
      email: "maria.garcia@college.edu",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 8,
      name: "Prof. Robert Lee",
      position: "Assistant Professor",
      department: "CSE",
      specialization: "Data Science",
      experience: "6 years",
      email: "robert.lee@college.edu",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadFaculty();
  }, []);

  const loadFaculty = async () => {
    try {
      const response = await facultyAPI.getAll();
      if (response.success) {
        setFacultyData(response.data);
      }
    } catch (error) {
      console.log('Using demo faculty data');
    }
  };

  const departments = ["All", "CSE", "IT", "ECE", "Mechanical", "EEE", "Civil"];

  const filteredFaculty = facultyData.filter(faculty => {
    const matchesSearch = faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === "All" || faculty.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  return (
    <>
      <Navbar />
      
      <div className="faculty-hero">
        <div className="faculty-hero-content">
          <h1 className="faculty-title">Faculty Members <i className="fas fa-chalkboard-teacher"></i></h1>
          <p className="faculty-subtitle">Experienced educators committed to academic excellence and innovation</p>
        </div>
      </div>

      <div className="faculty-filters">
        <div className="search-container">
          <i className="fas fa-search search-icon"></i>
          <input
            type="text"
            placeholder="Search faculty by name, position, or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="faculty-search"
          />
        </div>
        
        <div className="department-filter">
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="department-select"
          >
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept === "All" ? "All Departments" : dept}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="faculty-stats">
        <div className="stat-item">
          <div className="stat-number">{facultyData.length}+</div>
          <div className="stat-label">Total Faculty</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{facultyData.filter(f => f.position.includes("Professor")).length}+</div>
          <div className="stat-label">Professors</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{departments.length - 1}+</div>
          <div className="stat-label">Departments</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{Math.round(facultyData.reduce((sum, f) => sum + parseInt(f.experience), 0) / facultyData.length)}+</div>
          <div className="stat-label">Avg Experience</div>
        </div>
      </div>

      <div className="faculty-container">
        {filteredFaculty.length > 0 ? (
          filteredFaculty.map(faculty => (
            <div key={faculty.id} className="faculty-card enhanced">
              <div className="faculty-image-container">
                <img src={faculty.image} alt={faculty.name} />
                <div className="faculty-overlay">
                  <div className="faculty-actions">
                    <button className="action-btn" title="Email">
                      <i className="fas fa-envelope"></i>
                    </button>
                    <button className="action-btn" title="Profile">
                      <i className="fas fa-user"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="faculty-info">
                <h3>{faculty.name}</h3>
                <p className="position"><span>{faculty.position}</span></p>
                <p className="experience">Experience: {faculty.experience}</p>
                <p className="specialization">
                  <i className="fas fa-star"></i> {faculty.specialization}
                </p>
                <p className="email">
                  <i className="fas fa-envelope"></i> {faculty.email}
                </p>
                <div className="department-badge">{faculty.department}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <i className="fas fa-search"></i>
            <h3>No faculty members found</h3>
            <p>Try adjusting your search criteria or department filter</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
