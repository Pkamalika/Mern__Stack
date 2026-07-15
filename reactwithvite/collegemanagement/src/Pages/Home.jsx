import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Our College <i className="fas fa-graduation-cap"></i></h1>
          <p>Providing quality education and shaping future leaders with excellence.</p>
        </div>
      </section>

      <section className="college-image-section">
        <img 
          src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="College Campus" 
          className="college-image" 
        />
      </section>

      <section className="card-section">
        <div className="card">
          <div className="card-icon">🎓</div>
          <h3>About</h3>
          <p>Bluestone College of Engineering delivers quality technical education with modern infrastructure. We focus on shaping skilled engineers through innovative learning, hands-on training, and strong academic foundations, preparing them for successful professional careers.</p>
        </div>

        <div className="card">
          <div className="card-icon">🎯</div>
          <h3>Vision</h3>
          <p>To become a premier engineering institution recognized for academic excellence, cutting-edge research, and innovative practices, cultivating responsible, skilled professionals who contribute meaningfully to society and the global engineering community.</p>
        </div>

        <div className="card">
          <div className="card-icon">🚀</div>
          <h3>Mission</h3>
          <p>To provide a transformative learning environment that promotes academic excellence, innovation, and ethical values, equipping students with knowledge and skills to become competent professionals who drive progress and positively impact society.</p>
        </div>
      </section>

      <section className="card-section">
        <div className="card">
          <div className="card-icon">📚</div>
          <h3>Academic Excellence</h3>
          <p>Our comprehensive curriculum combines theoretical knowledge with practical application, ensuring students graduate with industry-ready skills and deep understanding of engineering principles.</p>
        </div>

        <div className="card">
          <div className="card-icon">🔬</div>
          <h3>Research & Innovation</h3>
          <p>State-of-the-art laboratories and research facilities enable groundbreaking projects in emerging technologies, fostering innovation and scientific discovery among students and faculty.</p>
        </div>

        <div className="card">
          <div className="card-icon">🌟</div>
          <h3>Student Life</h3>
          <p>Vibrant campus life with diverse clubs, sports, cultural events, and leadership opportunities that develop well-rounded personalities and lifelong friendships.</p>
        </div>
      </section>

      <h1 className="page-title">Why Choose Bluestone College?</h1>
      
      <section className="dept-container">
        <div className="dept-card">
          <div className="dept-content">
            <div className="dept-icon">👨‍🏫</div>
            <h3>Expert Faculty</h3>
            <p>Learn from industry experts and renowned academicians with years of experience in their respective fields.</p>
            <div className="dept-stats">
              <span>89+ Qualified Professors</span>
              <span>15+ Years Average Experience</span>
            </div>
          </div>
        </div>

        <div className="dept-card">
          <div className="dept-content">
            <div className="dept-icon">🏢</div>
            <h3>Modern Infrastructure</h3>
            <p>World-class facilities including smart classrooms, advanced labs, library, and recreational amenities.</p>
            <div className="dept-stats">
              <span>50+ Modern Classrooms</span>
              <span>25+ Research Labs</span>
            </div>
          </div>
        </div>

        <div className="dept-card">
          <div className="dept-content">
            <div className="dept-icon">💼</div>
            <h3>Industry Connections</h3>
            <p>Strong partnerships with leading companies ensuring excellent placement opportunities and internships.</p>
            <div className="dept-stats">
              <span>95% Placement Rate</span>
              <span>200+ Partner Companies</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-wrapper">
        <div className="contact-box">
          <h2 className="title">Quick Facts</h2>
          <div className="card-section">
            <div className="card">
              <div className="card-icon">📅</div>
              <h3>Established</h3>
              <p>Founded in 1985 with a legacy of 38+ years in engineering education and excellence.</p>
            </div>
            <div className="card">
              <div className="card-icon">🎓</div>
              <h3>Alumni Network</h3>
              <p>Over 15,000 successful graduates working in top companies worldwide.</p>
            </div>
            <div className="card">
              <div className="card-icon">🏆</div>
              <h3>Achievements</h3>
              <p>NAAC A+ accredited with numerous awards for academic and research excellence.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
