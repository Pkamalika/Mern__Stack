import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/main.css";


export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setIsOpen(false);
    navigate("/", { replace: true });
  };

  return (
    <header>
      <nav className="navbar">
        <h2 className="logo">
          <img src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80" alt="College Logo" className="logo-image" />
          Bluestone College of Engineering
        </h2>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${isOpen ? "nav-open" : ""}`}>
          <li><Link to="/home" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/departments" onClick={() => setIsOpen(false)}>Departments</Link></li>
          <li><Link to="/faculty" onClick={() => setIsOpen(false)}>Faculty</Link></li>
          <li><Link to="/admissions" onClick={() => setIsOpen(false)}>Admissions</Link></li>
          <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
          <li><Link to="/privacy" onClick={() => setIsOpen(false)}>Privacy</Link></li>
          <li><button onClick={handleLogout} className="nav-logout-btn">Logout</button></li>
        </ul>
      </nav>
    </header>
  );
}
