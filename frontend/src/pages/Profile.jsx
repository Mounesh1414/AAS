import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/profile.css';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    joinDate: '',
    bio: ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        department: user.department || '',
        role: user.role || '',
        joinDate: user.joinDate || new Date().toLocaleDateString(),
        bio: user.bio || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // TODO: Send update to backend
    setIsEditing(false);
    console.log('Profile updated:', formData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        department: user.department || '',
        role: user.role || '',
        joinDate: user.joinDate || new Date().toLocaleDateString(),
        bio: user.bio || ''
      });
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header-section">
          <button className="back-button" onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </button>
          <h1>My Profile</h1>
        </div>

        {/* Profile Card */}
        <div className="profile-card-main">
          {/* Avatar Section */}
          <div className="profile-avatar-section">
            <div className="avatar-large">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="avatar-info">
              <h2>{user?.name}</h2>
              <p className="role-badge">{user?.role?.toUpperCase()}</p>
              <p className="email-text">{user?.email}</p>
            </div>
          </div>

          {/* Edit Button */}
          <div className="profile-actions">
            {!isEditing ? (
              <button 
                className="btn-edit"
                onClick={() => setIsEditing(true)}
              >
                ✏️ Edit Profile
              </button>
            ) : (
              <div className="action-buttons">
                <button 
                  className="btn-save"
                  onClick={handleSave}
                >
                  ✓ Save Changes
                </button>
                <button 
                  className="btn-cancel"
                  onClick={handleCancel}
                >
                  ✕ Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Profile Details */}
        <div className="profile-details-section">
          <h3>Personal Information</h3>
          
          <div className="profile-grid">
            {/* Name */}
            <div className="form-group">
              <label>Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                />
              ) : (
                <p className="form-value">{formData.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email Address</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  disabled
                />
              ) : (
                <p className="form-value">{formData.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label>Phone Number</label>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter phone number"
                />
              ) : (
                <p className="form-value">{formData.phone || '—'}</p>
              )}
            </div>

            {/* Department */}
            <div className="form-group">
              <label>Department</label>
              {isEditing ? (
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter department"
                />
              ) : (
                <p className="form-value">{formData.department || '—'}</p>
              )}
            </div>

            {/* Role */}
            <div className="form-group">
              <label>Role</label>
              <p className="form-value">{formData.role?.toUpperCase() || '—'}</p>
            </div>

            {/* Join Date */}
            <div className="form-group">
              <label>Date Joined</label>
              <p className="form-value">{formData.joinDate}</p>
            </div>
          </div>

          {/* Bio */}
          <div className="form-group full-width">
            <label>Bio</label>
            {isEditing ? (
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Tell us about yourself"
                rows="4"
              />
            ) : (
              <p className="form-value">{formData.bio || 'No bio added yet'}</p>
            )}
          </div>
        </div>

        {/* Account Stats */}
        <div className="profile-stats-section">
          <h3>Account Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <p className="stat-label">Total Check-ins</p>
                <p className="stat-value">156</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <p className="stat-label">On-Time Rate</p>
                <p className="stat-value">98.5%</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⏰</div>
              <div className="stat-content">
                <p className="stat-label">Hours Worked</p>
                <p className="stat-value">1,248h</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <p className="stat-label">Attendance Score</p>
                <p className="stat-value">9.2/10</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
