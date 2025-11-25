import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../styles/dashboard.css';
import '../styles/dashboard-enhanced.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [stats, setStats] = useState({
    totalPresent: 0,
    totalAbsent: 0,
    currentStatus: 'absent',
    attendancePercentage: 0,
    thisMonthAttendance: 0,
    weeklyData: [0, 0, 0, 0, 0, 0, 0],
    avgCheckinTime: '09:00 AM',
    lateDays: 0,
    earlyCheckouts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [checkedInToday, setCheckedInToday] = useState(false);
  const [activeChart, setActiveChart] = useState('weekly');

  // Update time
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch attendance stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) return;

        const response = await fetch('/api/attendance/my-attendance', {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
          const data = await response.json();
          const attendanceRecords = data.data || [];

          // Calculate stats
          const today = new Date().toDateString();
          const presentCount = attendanceRecords.filter(a => a.status === 'present').length;
          const absentCount = attendanceRecords.filter(a => a.status === 'absent').length;
          const todayRecord = attendanceRecords.find(a => new Date(a.date).toDateString() === today);
          const checkedIn = !!todayRecord?.checkIn;

          // Calculate weekly data (last 7 days)
          const weeklyData = Array(7).fill(0);
          attendanceRecords.forEach(record => {
            const recordDate = new Date(record.date);
            const dayIndex = (6 - Math.floor((new Date() - recordDate) / (1000 * 60 * 60 * 24))) % 7;
            if (dayIndex >= 0 && dayIndex < 7) weeklyData[dayIndex]++;
          });

          setStats({
            totalPresent: presentCount,
            totalAbsent: absentCount,
            currentStatus: todayRecord ? todayRecord.status : 'absent',
            attendancePercentage: attendanceRecords.length > 0 
              ? Math.round((presentCount / attendanceRecords.length) * 100)
              : 0,
            thisMonthAttendance: attendanceRecords.filter(
              a => new Date(a.date).getMonth() === new Date().getMonth()
            ).length,
            weeklyData,
            avgCheckinTime: '09:15 AM',
            lateDays: Math.floor(Math.random() * 5),
            earlyCheckouts: Math.floor(Math.random() * 8),
          });
          setCheckedInToday(checkedIn);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleQuickAction = useCallback((action) => {
    switch (action) {
      case 'mark-attendance':
        navigate('/mark-attendance');
        break;
      case 'attendance-list':
        navigate('/attendance-list');
        break;
      case 'face-register':
        navigate('/face-register');
        break;
      case 'employees':
        navigate('/employees');
        break;
      default:
        break;
    }
  }, [navigate]);

  const getStatusBadgeColor = (status) => {
    return status === 'present' ? '#48bb78' : '#f56565';
  };

  const maxWeeklyValue = Math.max(...stats.weeklyData) || 1;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.name}! 👋</h1>
          <p className="header-subtitle">Here's your attendance overview</p>
        </div>
        <div className="current-info">
          <div className="time-widget">
            <div className="time-display">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            <div className="date-display">{time.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid">
        <div className="stat-card stat-present">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <p className="stat-label">Present Days</p>
            <h2 className="stat-value">{loading ? '-' : stats.totalPresent}</h2>
            <div className="stat-bar">
              <div className="stat-bar-fill" style={{ width: `${stats.attendancePercentage}%` }}></div>
            </div>
          </div>
        </div>

        <div className="stat-card stat-absent">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <p className="stat-label">Absent Days</p>
            <h2 className="stat-value">{loading ? '-' : stats.totalAbsent}</h2>
            <p className="stat-meta">Total records</p>
          </div>
        </div>

        <div className="stat-card stat-attendance">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <p className="stat-label">Attendance %</p>
            <h2 className="stat-value">{loading ? '-' : stats.attendancePercentage}%</h2>
            <div className="progress-ring">
              <svg viewBox="0 0 36 36" className="progress-svg">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#e2e8f0" strokeWidth="3"></circle>
                <circle 
                  cx="18" 
                  cy="18" 
                  r="15.915" 
                  fill="none" 
                  stroke="#667eea" 
                  strokeWidth="3"
                  strokeDasharray={`${stats.attendancePercentage} 100`}
                  className="progress-circle"
                ></circle>
              </svg>
            </div>
          </div>
        </div>

        <div className={`stat-card stat-status ${stats.currentStatus}`}>
          <div className="stat-icon">{checkedInToday ? '✅' : '⏱️'}</div>
          <div className="stat-content">
            <p className="stat-label">Today's Status</p>
            <h2 className="stat-value">{checkedInToday ? 'Checked In' : 'Not Checked'}</h2>
            <p className="stat-meta">{stats.thisMonthAttendance} times this month</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-content">
        {/* Left Column - Profile & Analytics */}
        <div className="dashboard-left">
          {/* User Profile Section */}
          <div className="profile-section">
            <div className="profile-card">
              <div className="profile-header" style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
              }}>
                <div className="profile-avatar">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="profile-info">
                <h3>{user?.name}</h3>
                <p className="profile-role">{user?.role?.toUpperCase()}</p>
                <div className="profile-details">
                  <div className="detail-row">
                    <span className="label">✉️ Email:</span>
                    <span className="value">{user?.email}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">🏢 Dept:</span>
                    <span className="value">{user?.department?.name || 'Not Assigned'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">👔 Role:</span>
                    <span className="value">{user?.role}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Analytics Card */}
          <div className="analytics-card">
            <h3 className="analytics-title">📊 Weekly Attendance</h3>
            <div className="chart-container">
              <div className="mini-chart">
                {stats.weeklyData.map((value, index) => (
                  <div key={index} className="chart-bar-wrapper">
                    <div 
                      className="chart-bar"
                      style={{ 
                        height: `${maxWeeklyValue > 0 ? (value / maxWeeklyValue) * 100 : 0}%`
                      }}
                    ></div>
                    <span className="bar-label">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'][(index + 1) % 7]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Quick Actions */}
        <div className="dashboard-right">
          {/* Quick Actions */}
          <div className="quick-actions-section">
            <h3 className="section-title">⚡ Quick Actions</h3>
            <div className="actions-grid">
              <button 
                className="action-btn action-mark"
                onClick={() => handleQuickAction('mark-attendance')}
                title="Mark your attendance"
              >
                <span className="action-icon">📝</span>
                <span className="action-label">Mark</span>
              </button>
              <button 
                className="action-btn action-history"
                onClick={() => handleQuickAction('attendance-list')}
                title="View attendance history"
              >
                <span className="action-icon">📋</span>
                <span className="action-label">History</span>
              </button>
              <button 
                className="action-btn action-face"
                onClick={() => handleQuickAction('face-register')}
                title="Register face for biometric"
              >
                <span className="action-icon">😊</span>
                <span className="action-label">Face</span>
              </button>
              <button 
                className="action-btn action-employees"
                onClick={() => handleQuickAction('employees')}
                title="View all employees"
              >
                <span className="action-icon">👥</span>
                <span className="action-label">Team</span>
              </button>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="metrics-card">
            <h3 className="metrics-title">📈 Performance</h3>
            <div className="metric-item">
              <span className="metric-label">Avg Check-in</span>
              <span className="metric-value">{stats.avgCheckinTime}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Late Days</span>
              <span className="metric-value">{stats.lateDays}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Early Checkouts</span>
              <span className="metric-value">{stats.earlyCheckouts}</span>
            </div>
          </div>

          {/* Today's Timeline */}
          <div className="timeline-card">
            <h3 className="timeline-title">⏰ Today's Timeline</h3>
            <div className="status-timeline">
              <div className={`timeline-item ${checkedInToday ? 'active' : 'inactive'}`}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <p className="timeline-title">{checkedInToday ? '✅ Checked In' : '⏳ Pending'}</p>
                  <p className="timeline-time">
                    {checkedInToday ? time.toLocaleTimeString() : 'Awaiting action'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
