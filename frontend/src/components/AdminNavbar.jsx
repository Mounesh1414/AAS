import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';
import '../styles/admin-navbar.css';

const AdminNavbar = () => {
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
    <nav className="admin-navbar">
      <div className="admin-navbar-content">
        {/* Logo */}
        <Link to="/admin/dashboard" className="admin-navbar-logo">
          <img src="/logo.svg" alt="digi_attend" className="admin-logo-img" />
          <span className="admin-logo-text">digi_attend</span>
          <span className="admin-badge">ADMIN</span>
        </Link>

        {/* Center Navigation */}
        <div className="admin-navbar-nav">
          <Link
            to="/admin/dashboard"
            className={`admin-nav-item ${isActive('/admin/dashboard') ? 'active' : ''}`}
            title="Dashboard"
          >
            <span className="admin-nav-icon">📊</span>
            <span className="admin-nav-label">Students & Groups</span>
          </Link>
          <Link
            to="/admin/profile"
            className={`admin-nav-item ${isActive('/admin/profile') ? 'active' : ''}`}
            title="Profile"
          >
            <span className="admin-nav-icon">👤</span>
            <span className="admin-nav-label">Profile</span>
          </Link>
          <Link
            to="/admin/settings"
            className={`admin-nav-item ${isActive('/admin/settings') ? 'active' : ''}`}
            title="Settings"
          >
            <span className="admin-nav-icon">⚙️</span>
            <span className="admin-nav-label">Settings</span>
          </Link>
        </div>

        {/* Right Side - User Menu */}
        <div className="admin-navbar-right">
          {/* Notifications */}
          <div className="admin-notification-wrapper">
            <button
              className="admin-nav-notification-btn"
              onClick={handleNotificationClick}
              title="Notifications"
            >
              <span className="admin-notification-icon">🔔</span>
            </button>
            {showNotifications && (
              <div className="admin-notification-dropdown">
                <div className="admin-notification-header">
                  <h4>Notifications</h4>
                </div>
                <div className="admin-notification-empty">
                  <p>No new notifications</p>
                </div>
              </div>
            )}
          </div>

          {/* User Dropdown */}
          <div className="admin-user-dropdown">
            <button
              className="admin-user-btn"
              onClick={() => setShowDropdown(!showDropdown)}
              title="User Menu"
            >
              <span className="admin-user-avatar">{user?.name?.charAt(0).toUpperCase()}</span>
              <span className="admin-user-name-short">{user?.name?.split(' ')[0]}</span>
              <span className="admin-dropdown-arrow">▼</span>
            </button>

            {showDropdown && (
              <div className="admin-dropdown-menu">
                <div className="admin-dropdown-header">
                  <p className="admin-dropdown-name">{user?.name}</p>
                  <p className="admin-dropdown-email">{user?.email}</p>
                  <p className="admin-dropdown-role">🛡️ {user?.role?.toUpperCase()}</p>
                </div>
                <div className="admin-dropdown-divider"></div>
                <button
                  onClick={() => {
                    navigate('/admin/profile');
                    setShowDropdown(false);
                  }}
                  className="admin-dropdown-item"
                  style={{
                    background: 'none',
                    border: 'none',
                    width: '100%',
                    textAlign: 'left',
                    cursor: 'pointer',
                    padding: '8px 16px'
                  }}
                >
                  <span>👤</span> Profile
                </button>
                <button
                  onClick={() => {
                    navigate('/admin/settings');
                    setShowDropdown(false);
                  }}
                  className="admin-dropdown-item"
                  style={{
                    background: 'none',
                    border: 'none',
                    width: '100%',
                    textAlign: 'left',
                    cursor: 'pointer',
                    padding: '8px 16px'
                  }}
                >
                  <span>⚙️</span> Settings
                </button>
                <div className="admin-dropdown-divider"></div>
                <button onClick={handleLogout} className="admin-dropdown-item admin-logout">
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

export default AdminNavbar;
