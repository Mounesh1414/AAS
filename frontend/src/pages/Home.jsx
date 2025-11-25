import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/home.css';
import '../styles/home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className="home-navbar">
        <div className="navbar-brand">
          <img src="/logo.svg" alt="digi_attend" className="brand-logo" />
          <span>digi_attend</span>
        </div>
        <div className="navbar-buttons">
          <button className="btn-login" onClick={() => navigate('/user-login')}>
            User Login
          </button>
          <button className="btn-login" onClick={() => navigate('/admin-login')}>
            Admin Login
          </button>
          <button className="btn-register" onClick={() => navigate('/register')}>
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Smart Attendance System
          </h1>
          <p className="hero-subtitle">
            Automated, Reliable, and Efficient Attendance Tracking for Employees and Students
          </p>
          <div className="hero-buttons">
            <button 
              className="btn-primary-large" 
              onClick={() => navigate('/register')}
            >
              Get Started Free
            </button>
            <button 
              className="btn-secondary-large"
              onClick={() => navigate('/features')}
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="hero-illustration">
          <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="30" width="260" height="200" fill="none" stroke="#667eea" strokeWidth="2" rx="8"/>
            <circle cx="80" cy="90" r="25" fill="#667eea" opacity="0.3"/>
            <circle cx="150" cy="110" r="20" fill="#764ba2" opacity="0.3"/>
            <circle cx="220" cy="95" r="22" fill="#667eea" opacity="0.3"/>
            <path d="M 40 180 Q 90 150 150 160 T 260 170" stroke="#667eea" strokeWidth="2" fill="none"/>
            <text x="150" y="270" fontSize="18" textAnchor="middle" fill="#667eea">Real-time Tracking</text>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose digi_attend?</h2>
        <div className="features-grid">
          <div className="feature-card" onClick={() => navigate('/features')}>
            <div className="feature-icon">📍</div>
            <h3>Real-time Tracking</h3>
            <p>Monitor attendance in real-time with instant notifications and updates</p>
            <span className="explore-link">Explore →</span>
          </div>
          <div className="feature-card" onClick={() => navigate('/features')}>
            <div className="feature-icon">📊</div>
            <h3>Analytics & Reports</h3>
            <p>Generate comprehensive reports and analytics for better insights</p>
            <span className="explore-link">Explore →</span>
          </div>
          <div className="feature-card" onClick={() => navigate('/features')}>
            <div className="feature-icon">🔐</div>
            <h3>Secure & Reliable</h3>
            <p>Enterprise-grade security with encrypted data and secure authentication</p>
            <span className="explore-link">Explore →</span>
          </div>
          <div className="feature-card" onClick={() => navigate('/features')}>
            <div className="feature-icon">⚡</div>
            <h3>Fast & Easy</h3>
            <p>Quick check-in/out with minimal steps - just one click</p>
            <span className="explore-link">Explore →</span>
          </div>
          <div className="feature-card" onClick={() => navigate('/features')}>
            <div className="feature-icon">📱</div>
            <h3>Mobile Friendly</h3>
            <p>Fully responsive design works seamlessly on all devices</p>
            <span className="explore-link">Explore →</span>
          </div>
          <div className="feature-card" onClick={() => navigate('/features')}>
            <div className="feature-icon">👥</div>
            <h3>Multi-User Support</h3>
            <p>Support for employees, students, managers, and administrators</p>
            <span className="explore-link">Explore →</span>
          </div>
        </div>
        <div className="explore-all">
          <button className="explore-btn" onClick={() => navigate('/features')}>
            View All Features →
          </button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Transform Your Attendance System?</h2>
        <p>Join hundreds of organizations using digi_attend for smarter attendance management</p>
        <div className="cta-buttons">
          <button 
            className="btn-primary-large" 
            onClick={() => navigate('/register')}
          >
            Start Free Trial
          </button>
          <button 
            className="btn-secondary-large"
            onClick={() => navigate('/login')}
          >
            Login to Your Account
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-top">
          <div className="footer-logo-section">
            <div className="footer-brand">
              <img src="/logo.svg" alt="digi_attend" className="footer-logo" />
              <h3>digi_attend</h3>
            </div>
            <p className="footer-tagline">Smart Attendance System for the modern workplace</p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-section">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#features" onClick={() => navigate('/features')}>Features</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h5>Support</h5>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>&copy; 2025 digi_attend. All rights reserved.</p>
          <div className="footer-meta">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
