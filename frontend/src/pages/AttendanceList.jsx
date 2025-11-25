import React, { useEffect, useState } from 'react';
import { getAttendance } from '../api/attendance.api';
import '../styles/table.css';

const AttendanceList = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState({
    status: '',
    startDate: '',
    endDate: '',
  });
  const [stats, setStats] = useState({
    total: 0,
    present: 0,
    absent: 0,
    percentage: 0,
  });

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const response = await getAttendance(filter);
      const records = response.attendance || response.data?.attendance || [];
      setAttendance(records);

      // Calculate stats
      const presentCount = records.filter(r => r.status === 'present' || (r.checkIn && r.checkOut)).length;
      const totalCount = records.length;
      setStats({
        total: totalCount,
        present: presentCount,
        absent: totalCount - presentCount,
        percentage: totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0,
      });
    } catch (err) {
      setError('Failed to fetch attendance records');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter({ ...filter, [name]: value });
  };

  const handleApplyFilter = () => {
    fetchAttendance();
  };

  const handleReset = () => {
    setFilter({ status: '', startDate: '', endDate: '' });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateHours = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return '-';
    const diff = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60);
    return `${Math.floor(diff)}h ${Math.round((diff % 1) * 60)}m`;
  };

  const getStatusBadgeClass = (record) => {
    if (record.checkIn && record.checkOut) return 'badge-present';
    if (record.checkIn && !record.checkOut) return 'badge-partial';
    return 'badge-absent';
  };

  const getStatusText = (record) => {
    if (record.checkIn && record.checkOut) return 'Present';
    if (record.checkIn && !record.checkOut) return 'Checked In';
    return 'Absent';
  };

  if (loading) {
    return (
      <div className="table-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading attendance records...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      {/* Header */}
      <div className="table-header">
        <div>
          <h1>Attendance Records</h1>
          <p className="header-subtitle">View and manage your attendance history</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-row">
        <div className="stat-badge stat-total">
          <span className="stat-icon">📊</span>
          <div>
            <p>Total Records</p>
            <h3>{stats.total}</h3>
          </div>
        </div>
        <div className="stat-badge stat-present-badge">
          <span className="stat-icon">✅</span>
          <div>
            <p>Present Days</p>
            <h3>{stats.present}</h3>
          </div>
        </div>
        <div className="stat-badge stat-absent-badge">
          <span className="stat-icon">❌</span>
          <div>
            <p>Absent Days</p>
            <h3>{stats.absent}</h3>
          </div>
        </div>
        <div className="stat-badge stat-percent">
          <span className="stat-icon">🎯</span>
          <div>
            <p>Attendance %</p>
            <h3>{stats.percentage}%</h3>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-error">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* Filters */}
      <div className="filter-section">
        <div className="filter-group">
          <label>Status</label>
          <select name="status" value={filter.status} onChange={handleFilterChange}>
            <option value="">All Status</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
            <option value="leave">Leave</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Start Date</label>
          <input
            type="date"
            name="startDate"
            value={filter.startDate}
            onChange={handleFilterChange}
          />
        </div>
        <div className="filter-group">
          <label>End Date</label>
          <input
            type="date"
            name="endDate"
            value={filter.endDate}
            onChange={handleFilterChange}
          />
        </div>
        <div className="filter-actions">
          <button onClick={handleApplyFilter} className="btn-filter btn-apply">
            🔍 Apply
          </button>
          <button onClick={handleReset} className="btn-filter btn-reset">
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Duration</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.length > 0 ? (
              attendance.map((record) => (
                <tr key={record._id} className="table-row">
                  <td data-label="Date">
                    <span className="date-badge">{formatDate(record.date)}</span>
                  </td>
                  <td data-label="Check In">
                    {record.checkIn ? (
                      <span className="time-value">
                        {formatTime(record.checkIn)}
                      </span>
                    ) : (
                      <span className="time-empty">-</span>
                    )}
                  </td>
                  <td data-label="Check Out">
                    {record.checkOut ? (
                      <span className="time-value">
                        {formatTime(record.checkOut)}
                      </span>
                    ) : (
                      <span className="time-empty">-</span>
                    )}
                  </td>
                  <td data-label="Duration">
                    <span className="duration-value">
                      {calculateHours(record.checkIn, record.checkOut)}
                    </span>
                  </td>
                  <td data-label="Status">
                    <span className={`badge ${getStatusBadgeClass(record)}`}>
                      {getStatusText(record)}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr className="empty-row">
                <td colSpan="5">
                  <div className="empty-state">
                    <span className="empty-icon">📭</span>
                    <p>No attendance records found</p>
                    <small>Try adjusting your filters</small>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Records Count */}
      {attendance.length > 0 && (
        <div className="records-info">
          Showing {attendance.length} record{attendance.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
};

export default AttendanceList;
