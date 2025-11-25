import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/settings.css';

const Settings = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    smsAlerts: false,
    darkMode: false,
    twoFactor: false,
    sessionTimeout: '30'
  });

  const [activeTab, setActiveTab] = useState('general');
  const [saveMessage, setSaveMessage] = useState('');

  const handleToggle = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveSettings = () => {
    // TODO: Send to backend
    setSaveMessage('Settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
    console.log('Settings saved:', settings);
  };

  const handleChangePassword = () => {
    navigate('/change-password');
  };

  const handleLogoutAll = () => {
    if (window.confirm('Are you sure you want to logout from all devices?')) {
      // TODO: Send logout all request to backend
      logout();
      navigate('/login');
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('⚠️ WARNING: This action cannot be undone. Are you sure you want to delete your account?')) {
      // TODO: Send delete request to backend
      console.log('Account deletion requested');
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-container">
        {/* Header */}
        <div className="settings-header">
          <button className="back-button" onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </button>
          <h1>Settings</h1>
        </div>

        {/* Tabs */}
        <div className="settings-tabs">
          <button
            className={`tab-button ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            ⚙️ General
          </button>
          <button
            className={`tab-button ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            🔔 Notifications
          </button>
          <button
            className={`tab-button ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            🔒 Security
          </button>
          <button
            className={`tab-button ${activeTab === 'privacy' ? 'active' : ''}`}
            onClick={() => setActiveTab('privacy')}
          >
            👁️ Privacy
          </button>
        </div>

        {/* Content */}
        <div className="settings-content">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="settings-section">
              <h2>General Settings</h2>
              
              <div className="setting-group">
                <label>Theme Preference</label>
                <div className="setting-option">
                  <input
                    type="checkbox"
                    id="darkMode"
                    checked={settings.darkMode}
                    onChange={() => handleToggle('darkMode')}
                  />
                  <label htmlFor="darkMode" className="checkbox-label">
                    Enable Dark Mode
                  </label>
                </div>
              </div>

              <div className="setting-group">
                <label>Session Timeout</label>
                <select
                  name="sessionTimeout"
                  value={settings.sessionTimeout}
                  onChange={handleChange}
                  className="setting-select"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="120">2 hours</option>
                  <option value="0">Never</option>
                </select>
              </div>

              <div className="setting-group">
                <label>Language</label>
                <select className="setting-select">
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                </select>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>Notification Preferences</h2>
              
              <div className="setting-group">
                <div className="setting-option">
                  <input
                    type="checkbox"
                    id="emailNotif"
                    checked={settings.emailNotifications}
                    onChange={() => handleToggle('emailNotifications')}
                  />
                  <label htmlFor="emailNotif" className="checkbox-label">
                    <span className="icon">📧</span>
                    <span>
                      <strong>Email Notifications</strong>
                      <span className="description">Receive updates via email</span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="setting-group">
                <div className="setting-option">
                  <input
                    type="checkbox"
                    id="pushNotif"
                    checked={settings.pushNotifications}
                    onChange={() => handleToggle('pushNotifications')}
                  />
                  <label htmlFor="pushNotif" className="checkbox-label">
                    <span className="icon">🔔</span>
                    <span>
                      <strong>Push Notifications</strong>
                      <span className="description">Browser notifications</span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="setting-group">
                <div className="setting-option">
                  <input
                    type="checkbox"
                    id="smsAlerts"
                    checked={settings.smsAlerts}
                    onChange={() => handleToggle('smsAlerts')}
                  />
                  <label htmlFor="smsAlerts" className="checkbox-label">
                    <span className="icon">💬</span>
                    <span>
                      <strong>SMS Alerts</strong>
                      <span className="description">Critical alerts via SMS</span>
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="settings-section">
              <h2>Security Settings</h2>
              
              <div className="setting-group">
                <div className="setting-option">
                  <input
                    type="checkbox"
                    id="twoFactor"
                    checked={settings.twoFactor}
                    onChange={() => handleToggle('twoFactor')}
                  />
                  <label htmlFor="twoFactor" className="checkbox-label">
                    <span className="icon">🔐</span>
                    <span>
                      <strong>Two-Factor Authentication</strong>
                      <span className="description">Add extra security to your account</span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="setting-group">
                <label>Password Management</label>
                <button 
                  className="btn-secondary"
                  onClick={handleChangePassword}
                >
                  🔑 Change Password
                </button>
              </div>

              <div className="setting-group">
                <label>Active Sessions</label>
                <p className="setting-description">Manage your active sessions across devices</p>
                <button 
                  className="btn-warning"
                  onClick={handleLogoutAll}
                >
                  🚪 Logout from All Devices
                </button>
              </div>
            </div>
          )}

          {/* Privacy Settings */}
          {activeTab === 'privacy' && (
            <div className="settings-section">
              <h2>Privacy & Data</h2>
              
              <div className="setting-group">
                <h3>Data & Privacy</h3>
                <p className="setting-description">
                  Manage how your data is used and shared
                </p>
                <div className="privacy-options">
                  <label className="privacy-item">
                    <input type="radio" name="profile-visibility" value="public" />
                    <span>Public - Visible to everyone</span>
                  </label>
                  <label className="privacy-item">
                    <input type="radio" name="profile-visibility" value="private" defaultChecked />
                    <span>Private - Only visible to admins</span>
                  </label>
                </div>
              </div>

              <div className="setting-group">
                <label>Account Actions</label>
                <div className="action-group">
                  <button className="btn-secondary">
                    📥 Download My Data
                  </button>
                  <button 
                    className="btn-danger"
                    onClick={handleDeleteAccount}
                  >
                    🗑️ Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="settings-footer">
          {saveMessage && <p className="save-message">{saveMessage}</p>}
          <button 
            className="btn-primary-save"
            onClick={handleSaveSettings}
          >
            💾 Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
