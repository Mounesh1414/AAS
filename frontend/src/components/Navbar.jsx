import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { showInfo } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    showInfo('No new notifications');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-content">
        {/* Logo */}
        <Link to="/dashboard" className="navbar-logo">
          <img src="/logo.svg" alt="digi_attend" className="logo-img" />
          <span className="logo-text">Digi-Attend</span>
        </Link>

        {/* Center Navigation */}
        <div className="navbar-nav">
          <Link 
            to="/dashboard" 
            className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}
            title="Dashboard"
          >
            <span className="nav-icon">📊</span>
            <span className="nav-label">Dashboard</span>
          </Link>
          <Link 
            to="/mark-attendance" 
            className={`nav-item ${isActive('/mark-attendance') ? 'active' : ''}`}
            title="Mark Attendance"
          >
            <span className="nav-icon">✅</span>
            <span className="nav-label">Mark</span>
          </Link>
          <Link 
            to="/attendance-list" 
            className={`nav-item ${isActive('/attendance-list') ? 'active' : ''}`}
            title="Attendance History"
          >
            <span className="nav-icon">📋</span>
            <span className="nav-label">History</span>
          </Link>
          <Link 
            to="/employees" 
            className={`nav-item ${isActive('/employees') ? 'active' : ''}`}
            title="Employees"
          >
            <span className="nav-icon">👥</span>
            <span className="nav-label">Team</span>
          </Link>
          <Link 
            to="/face-register" 
            className={`nav-item ${isActive('/face-register') ? 'active' : ''}`}
            title="Face Registration"
          >
            <span className="nav-icon">😊</span>
            <span className="nav-label">Face</span>
          </Link>
        </div>

        {/* Right Side - User Menu */}
        <div className="navbar-right">
          {/* Notifications */}
          <div className="notification-wrapper">
            <button 
              className="nav-notification-btn" 
              onClick={handleNotificationClick}
              title="Notifications"
            >
              <span className="notification-icon">🔔</span>
            </button>
            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <h4>Notifications</h4>
                </div>
                <div className="notification-empty">
                  <p>No new notifications</p>
                </div>
              </div>
            )}
          </div>

          {/* User Dropdown */}
          <div className="user-dropdown">
            <button
              className="user-btn"
              onClick={() => setShowDropdown(!showDropdown)}
              title="User Menu"
            >
              <span className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</span>
              <span className="user-name-short">{user?.name?.split(' ')[0]}</span>
              <span className="dropdown-arrow">▼</span>
            </button>

            {showDropdown && (
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  <p className="dropdown-name">{user?.name}</p>
                  <p className="dropdown-email">{user?.email}</p>
                  <p className="dropdown-role">{user?.role?.toUpperCase()}</p>
                </div>
                <div className="dropdown-divider"></div>
                <button 
                  onClick={() => {
                    navigate('/profile');
                    setShowDropdown(false);
                  }}
                  className="dropdown-item"
                  style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer', padding: '8px 16px' }}
                >
                  <span>👤</span> Profile
                </button>
                <button 
                  onClick={() => {
                    navigate('/settings');
                    setShowDropdown(false);
                  }}
                  className="dropdown-item"
                  style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer', padding: '8px 16px' }}
                >
                  <span>⚙️</span> Settings
                </button>
                <div className="dropdown-divider"></div>
                <button onClick={handleLogout} className="dropdown-item logout">
                  <span>🚪</span> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
