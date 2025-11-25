import React, { useContext, useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { AttendanceContext } from '../context/AttendanceContext';
import '../styles/attendance.css';

const MarkAttendance = () => {
  const { user } = useAuth();
  const { checkIn, checkOut, currentStatus, loading, error } = useContext(AttendanceContext);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [time, setTime] = useState(new Date());
  const [todayData, setTodayData] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch today's attendance data
  useEffect(() => {
    const fetchTodayData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/attendance/my-attendance', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          const today = new Date().toDateString();
          const todayRecord = data.data?.find(a => new Date(a.date).toDateString() === today);
          setTodayData(todayRecord);
        }
      } catch (err) {
        console.error('Error fetching today data:', err);
      }
    };
    fetchTodayData();
  }, []);

  const handleCheckIn = async () => {
    try {
      setMessageType('');
      await checkIn();
      setMessageType('success');
      setMessage('✓ Check-in successful! Have a productive day!');
      setTimeout(() => setMessage(''), 4000);
      // Refresh today data
      setTimeout(() => window.location.reload(), 2000);
    } catch (err) {
      setMessageType('error');
      setMessage(err.response?.data?.message || '✗ Check-in failed. Please try again.');
    }
  };

  const handleCheckOut = async () => {
    try {
      setMessageType('');
      await checkOut();
      setMessageType('success');
      setMessage('✓ Check-out successful! Have a great day!');
      setTimeout(() => setMessage(''), 4000);
      setTimeout(() => window.location.reload(), 2000);
    } catch (err) {
      setMessageType('error');
      setMessage(err.response?.data?.message || '✗ Check-out failed. Please try again.');
    }
  };

  const isCheckedIn = todayData?.checkIn !== null && todayData?.checkIn !== undefined;
  const isCheckedOut = todayData?.checkOut !== null && todayData?.checkOut !== undefined;

  return (
    <div className="attendance-container">
      {/* Header */}
      <div className="attendance-header">
        <h1>Mark Attendance</h1>
        <p className="header-subtitle">Check in and out to track your working hours</p>
      </div>

      {/* Alert Messages */}
      {error && (
        <div className="alert alert-error">
          <span className="alert-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}
      {message && (
        <div className={`alert alert-${messageType}`}>
          <span className="alert-icon">{messageType === 'success' ? '✓' : '✗'}</span>
          <span>{message}</span>
        </div>
      )}

      <div className="attendance-grid">
        {/* Left - Time Display */}
        <div className="time-display-card">
          <div className="time-widget-large">
            <div className="time-large">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
            <div className="date-large">{time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</div>
            <div className="day-info">
              <p>Good {time.getHours() < 12 ? 'Morning' : time.getHours() < 18 ? 'Afternoon' : 'Evening'}, {user?.name}!</p>
            </div>
          </div>

          {/* Attendance Status */}
          <div className="status-cards">
            <div className={`status-item ${isCheckedIn ? 'active' : 'inactive'}`}>
              <div className="status-icon">↓</div>
              <div className="status-text">
                <p className="status-label">Check In</p>
                <p className="status-time">
                  {isCheckedIn ? new Date(todayData.checkIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Not checked in'}
                </p>
              </div>
            </div>
            <div className={`status-item ${isCheckedOut ? 'active' : 'inactive'}`}>
              <div className="status-icon">↑</div>
              <div className="status-text">
                <p className="status-label">Check Out</p>
                <p className="status-time">
                  {isCheckedOut ? new Date(todayData.checkOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Not checked out'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Action Buttons */}
        <div className="action-cards">
          <div className="action-card check-in-card">
            <div className="card-header">
              <div className="card-icon">📥</div>
              <h2>Check In</h2>
            </div>
            <div className="card-body">
              <p className="card-desc">Mark your arrival and start your workday</p>
              <div className="card-details">
                {isCheckedIn ? (
                  <div className="checked-item">
                    <span className="check-mark">✓</span>
                    <span>Checked in at {new Date(todayData.checkIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                ) : (
                  <p className="not-checked">Not checked in yet</p>
                )}
              </div>
            </div>
            <button
              onClick={handleCheckIn}
              disabled={loading || isCheckedIn}
              className={`btn-action btn-check-in ${isCheckedIn ? 'completed' : ''}`}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : isCheckedIn ? (
                <>
                  <span>✓</span>
                  Checked In
                </>
              ) : (
                <>
                  <span>▶</span>
                  Check In Now
                </>
              )}
            </button>
          </div>

          <div className="action-card check-out-card">
            <div className="card-header">
              <div className="card-icon">📤</div>
              <h2>Check Out</h2>
            </div>
            <div className="card-body">
              <p className="card-desc">Mark your departure and end your workday</p>
              <div className="card-details">
                {isCheckedOut ? (
                  <div className="checked-item">
                    <span className="check-mark">✓</span>
                    <span>Checked out at {new Date(todayData.checkOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                ) : (
                  <p className="not-checked">Not checked out yet</p>
                )}
              </div>
            </div>
            <button
              onClick={handleCheckOut}
              disabled={loading || !isCheckedIn || isCheckedOut}
              className={`btn-action btn-check-out ${isCheckedOut ? 'completed' : ''}`}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : isCheckedOut ? (
                <>
                  <span>✓</span>
                  Checked Out
                </>
              ) : isCheckedIn ? (
                <>
                  <span>▶</span>
                  Check Out Now
                </>
              ) : (
                <>
                  <span>⏱</span>
                  Check In First
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Working Hours Summary */}
      {isCheckedIn && (
        <div className="working-hours-card">
          <h3>Working Hours</h3>
          <div className="hours-display">
            {isCheckedOut ? (
              <>
                <div className="hours-item">
                  <span className="hours-label">Duration:</span>
                  <span className="hours-value">
                    {(() => {
                      const checkIn = new Date(todayData.checkIn);
                      const checkOut = new Date(todayData.checkOut);
                      const diff = (checkOut - checkIn) / (1000 * 60 * 60);
                      return `${Math.floor(diff)}h ${Math.round((diff % 1) * 60)}m`;
                    })()}
                  </span>
                </div>
              </>
            ) : (
              <div className="hours-item">
                <span className="hours-label">Working since:</span>
                <span className="hours-value">
                  {(() => {
                    const checkIn = new Date(todayData.checkIn);
                    const now = new Date();
                    const diff = (now - checkIn) / (1000 * 60 * 60);
                    return `${Math.floor(diff)}h ${Math.round((diff % 1) * 60)}m`;
                  })()}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MarkAttendance;
