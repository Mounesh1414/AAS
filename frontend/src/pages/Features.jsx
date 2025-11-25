import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/features.css';

const Features = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 1,
      icon: '📍',
      title: 'Real-time Tracking',
      short: 'Monitor attendance in real-time with instant notifications and updates',
      details: [
        'Live attendance dashboard showing real-time status',
        'Instant notifications for check-in/check-out events',
        'Real-time location tracking (optional)',
        'Automated alerts for late arrivals',
        'Live employee status visibility',
        'Immediate sync across all devices'
      ]
    },
    {
      id: 2,
      icon: '📊',
      title: 'Analytics & Reports',
      short: 'Generate comprehensive reports and analytics for better insights',
      details: [
        'Daily, weekly, and monthly attendance reports',
        'Department-wise analytics and insights',
        'Absent and late arrival patterns',
        'Attendance percentage calculations',
        'Export reports in multiple formats (PDF, Excel)',
        'Custom date range selection',
        'Visual charts and graphs'
      ]
    },
    {
      id: 3,
      icon: '🔐',
      title: 'Secure & Reliable',
      short: 'Enterprise-grade security with encrypted data and secure authentication',
      details: [
        'JWT-based token authentication',
        'Bcryptjs password hashing and encryption',
        'Role-based access control (RBAC)',
        'Data encryption at rest and in transit',
        'Audit logs for all operations',
        'Two-factor authentication support',
        'Compliant with data protection standards'
      ]
    },
    {
      id: 4,
      icon: '⚡',
      title: 'Fast & Easy',
      short: 'Quick check-in/out with minimal steps - just one click',
      details: [
        'One-click check-in and check-out',
        'Auto-calculation of working hours',
        'Biometric fingerprint recognition',
        'Voice-activated check-in (optional)',
        'QR code scanning support',
        'Offline mode with sync capability',
        'Minimal loading time'
      ]
    },
    {
      id: 5,
      icon: '📱',
      title: 'Mobile Friendly',
      short: 'Fully responsive design works seamlessly on all devices',
      details: [
        'Progressive Web App (PWA) support',
        'Works on iOS, Android, and web',
        'Touch-optimized interface',
        'Offline functionality on mobile',
        'Push notifications on mobile devices',
        'Responsive design for all screen sizes',
        'Fast loading on slow networks'
      ]
    },
    {
      id: 6,
      icon: '👥',
      title: 'Multi-User Support',
      short: 'Support for employees, students, managers, and administrators',
      details: [
        'Multiple user roles: Admin, Manager, Employee',
        'Student attendance tracking',
        'Department management',
        'Customizable user permissions',
        'Bulk user import from CSV',
        'User profile management',
        'Activity logs and monitoring'
      ]
    }
  ];

  return (
    <div className="features-container">
      {/* Header */}
      <div className="features-header">
        <div className="features-header-content">
          <button className="back-btn" onClick={() => navigate('/')}>
            ← Back Home
          </button>
          <h1>Powerful Features</h1>
          <p>Explore all the amazing capabilities of digi_attend</p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="features-grid">
        {features.map((feature) => (
          <div key={feature.id} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-short">{feature.short}</p>
            
            <div className="feature-details">
              <h4>Key Features:</h4>
              <ul>
                {feature.details.map((detail, idx) => (
                  <li key={idx}>
                    <span className="check-mark">✓</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <button 
              className="learn-more-btn"
              onClick={() => window.scrollTo(0, 0)}
            >
              Learn More →
            </button>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="features-cta">
        <div className="cta-content">
          <h2>Ready to Transform Your Attendance System?</h2>
          <p>Join thousands of organizations using digi_attend for better attendance management</p>
          <div className="cta-buttons">
            <button 
              className="btn-primary-large"
              onClick={() => navigate('/login')}
            >
              Get Started Now
            </button>
            <button 
              className="btn-secondary-large"
              onClick={() => navigate('/')}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="features-stats">
        <div className="stat-card">
          <div className="stat-number">10K+</div>
          <div className="stat-label">Active Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">500+</div>
          <div className="stat-label">Organizations</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">99.9%</div>
          <div className="stat-label">Uptime</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Support</div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="features-faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>Can I use it offline?</h4>
            <p>Yes! digi_attend supports offline mode. Your data will sync automatically when you're back online.</p>
          </div>
          <div className="faq-item">
            <h4>Is my data secure?</h4>
            <p>Absolutely. We use enterprise-grade encryption and follow all data protection standards.</p>
          </div>
          <div className="faq-item">
            <h4>How many users can I add?</h4>
            <p>There's no limit! Scale from 10 to 10,000+ users without any issues.</p>
          </div>
          <div className="faq-item">
            <h4>What devices are supported?</h4>
            <p>Works on all devices - Windows, Mac, Linux, iOS, Android, and tablets.</p>
          </div>
          <div className="faq-item">
            <h4>Can I export reports?</h4>
            <p>Yes, export to PDF, Excel, CSV and other formats for easy sharing and analysis.</p>
          </div>
          <div className="faq-item">
            <h4>Is there a free trial?</h4>
            <p>Yes! Start with our free tier or contact us for a guided demo.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
