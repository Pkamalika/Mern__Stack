import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function Privacy() {
  const [activeSection, setActiveSection] = useState('privacy');
  const [lastUpdated] = useState(new Date().toLocaleDateString());

  const sections = [
    { id: 'privacy', title: 'Student Privacy Policy', icon: 'fas fa-user-graduate' },
    { id: 'terms', title: 'Academic Terms & Conditions', icon: 'fas fa-graduation-cap' },
    { id: 'cookies', title: 'Website Usage Policy', icon: 'fas fa-laptop' },
    { id: 'data', title: 'Student Data Protection', icon: 'fas fa-shield-alt' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.policy-section');
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 100) {
          current = section.getAttribute('id');
        }
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      
      <div className="privacy-hero">
        <div className="privacy-hero-content">
          <h1 className="privacy-title">Student Privacy & Academic Policies</h1>
          <p className="privacy-subtitle">Protecting student data and ensuring academic transparency at Bluestone College</p>
          <div className="last-updated">
            <i className="fas fa-calendar-alt"></i>
            Last updated: {lastUpdated}
          </div>
        </div>
      </div>

      <div className="privacy-container">
        <div className="privacy-sidebar">
          <div className="sidebar-content">
            <h3>Quick Navigation</h3>
            <nav className="privacy-nav">
              {sections.map(section => (
                <button
                  key={section.id}
                  className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
                  onClick={() => scrollToSection(section.id)}
                >
                  <i className={section.icon}></i>
                  {section.title}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="privacy-content">
          <section id="privacy" className="policy-section">
            <div className="section-header">
              <i className="fas fa-user-graduate"></i>
              <h2>Student Privacy Policy</h2>
            </div>
            
            <div className="policy-card">
              <h3>1. Introduction</h3>
              <p>Bluestone College of Engineering is committed to protecting your personal data and ensuring transparency in how we collect, use, and protect your information. This policy explains our practices regarding your personal data.</p>
            </div>

            <div className="policy-card">
              <h3>2. Information We Collect</h3>
              <div className="info-grid">
                <div className="info-item">
                  <i className="fas fa-user"></i>
                  <h4>Personal Information</h4>
                  <p>Name, email, phone number, address, and academic records</p>
                </div>
                <div className="info-item">
                  <i className="fas fa-lock"></i>
                  <h4>Authentication Data</h4>
                  <p>Login credentials and security information</p>
                </div>
                <div className="info-item">
                  <i className="fas fa-chart-line"></i>
                  <h4>Usage Analytics</h4>
                  <p>Website usage patterns and performance metrics</p>
                </div>
                <div className="info-item">
                  <i className="fas fa-camera"></i>
                  <h4>Media Content</h4>
                  <p>Photos, documents, and academic materials</p>
                </div>
              </div>
            </div>

            <div className="policy-card">
              <h3>3. How We Use Your Information</h3>
              <ul className="styled-list">
                <li><i className="fas fa-graduation-cap"></i> Provide academic and administrative services</li>
                <li><i className="fas fa-headset"></i> Respond to inquiries and support requests</li>
                <li><i className="fas fa-shield-alt"></i> Improve system performance and security</li>
                <li><i className="fas fa-envelope"></i> Send important notifications and updates</li>
                <li><i className="fas fa-chart-bar"></i> Analyze usage patterns for service improvement</li>
              </ul>
            </div>

            <div className="policy-card">
              <h3>4. Data Protection & Security</h3>
              <p>We implement industry-standard security measures including encryption, secure servers, and regular security audits. Your information is stored securely and will not be shared with third parties without your explicit consent, except when legally required.</p>
            </div>
          </section>

          <section id="terms" className="policy-section">
            <div className="section-header">
              <i className="fas fa-graduation-cap"></i>
              <h2>Academic Terms & Conditions</h2>
            </div>
            
            <div className="policy-card">
              <h3>5. Acceptance of Terms</h3>
              <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
            </div>

            <div className="policy-card">
              <h3>6. User Responsibilities</h3>
              <div className="responsibility-grid">
                <div className="responsibility-item">
                  <i className="fas fa-check-circle"></i>
                  <p>Provide accurate and truthful information</p>
                </div>
                <div className="responsibility-item">
                  <i className="fas fa-ban"></i>
                  <p>Do not misuse or attempt unauthorized access</p>
                </div>
                <div className="responsibility-item">
                  <i className="fas fa-copyright"></i>
                  <p>Respect intellectual property rights</p>
                </div>
                <div className="responsibility-item">
                  <i className="fas fa-users"></i>
                  <p>Maintain respectful communication</p>
                </div>
              </div>
            </div>

            <div className="policy-card">
              <h3>7. Prohibited Activities</h3>
              <ul className="styled-list danger">
                <li><i className="fas fa-times-circle"></i> Attempting to gain unauthorized access</li>
                <li><i className="fas fa-times-circle"></i> Distributing malicious software</li>
                <li><i className="fas fa-times-circle"></i> Harassment or inappropriate behavior</li>
                <li><i className="fas fa-times-circle"></i> Violation of applicable laws</li>
              </ul>
            </div>
          </section>

          <section id="cookies" className="policy-section">
            <div className="section-header">
              <i className="fas fa-laptop"></i>
              <h2>Website Usage Policy</h2>
            </div>
            
            <div className="policy-card">
              <h3>8. What Are Cookies</h3>
              <p>Cookies are small text files stored on your device that help us improve your browsing experience and provide personalized content.</p>
            </div>

            <div className="policy-card">
              <h3>9. Types of Cookies We Use</h3>
              <div className="cookie-types">
                <div className="cookie-type">
                  <h4><i className="fas fa-cog"></i> Essential Cookies</h4>
                  <p>Required for basic website functionality</p>
                </div>
                <div className="cookie-type">
                  <h4><i className="fas fa-chart-pie"></i> Analytics Cookies</h4>
                  <p>Help us understand how visitors use our site</p>
                </div>
                <div className="cookie-type">
                  <h4><i className="fas fa-user-cog"></i> Preference Cookies</h4>
                  <p>Remember your settings and preferences</p>
                </div>
              </div>
            </div>
          </section>

          <section id="data" className="policy-section">
            <div className="section-header">
              <i className="fas fa-shield-alt"></i>
              <h2>Student Data Protection</h2>
            </div>
            
            <div className="policy-card">
              <h3>10. Your Rights</h3>
              <div className="rights-grid">
                <div className="right-item">
                  <i className="fas fa-eye"></i>
                  <h4>Right to Access</h4>
                  <p>Request copies of your personal data</p>
                </div>
                <div className="right-item">
                  <i className="fas fa-edit"></i>
                  <h4>Right to Rectification</h4>
                  <p>Request correction of inaccurate data</p>
                </div>
                <div className="right-item">
                  <i className="fas fa-trash"></i>
                  <h4>Right to Erasure</h4>
                  <p>Request deletion of your data</p>
                </div>
                <div className="right-item">
                  <i className="fas fa-download"></i>
                  <h4>Right to Portability</h4>
                  <p>Request transfer of your data</p>
                </div>
              </div>
            </div>

            <div className="policy-card">
              <h3>11. Contact Information</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <h4>Email</h4>
                    <p>privacy@bluestone.ac.in</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <div>
                    <h4>Phone</h4>
                    <p>+91 98756 43210</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <h4>Address</h4>
                    <p>Bluestone College of Engineering<br />Coimbatore, Tamil Nadu</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="policy-card">
              <h3>12. Changes to This Policy</h3>
              <p>We may update this policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "last updated" date.</p>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </>
  );
}
