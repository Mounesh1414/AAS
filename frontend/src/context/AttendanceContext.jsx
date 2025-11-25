import React, { createContext, useState, useEffect } from 'react';
import { checkIn, checkOut, getAttendance } from '../api/attendance.api';

export const AttendanceContext = createContext();

export const AttendanceProvider = ({ children }) => {
  const [attendance, setAttendance] = useState([]);
  const [currentStatus, setCurrentStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCheckIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await checkIn();
      setCurrentStatus('checked-in');
      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'Check-in failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await checkOut();
      setCurrentStatus('checked-out');
      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'Check-out failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendance = async (query = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAttendance(query);
      setAttendance(response.attendance || response.data?.attendance || []);
      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch attendance');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AttendanceContext.Provider
      value={{
        attendance,
        currentStatus,
        loading,
        error,
        checkIn: handleCheckIn,
        checkOut: handleCheckOut,
        fetchAttendance,
      }}
    >
      {children}
    </AttendanceContext.Provider>
  );
};
