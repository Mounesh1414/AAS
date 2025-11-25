import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const checkIn = async () => {
  const response = await axios.post(`${API_URL}/attendance/check-in`);
  return response.data;
};

export const checkOut = async () => {
  const response = await axios.post(`${API_URL}/attendance/check-out`);
  return response.data;
};

export const getAttendance = async (query = {}) => {
  const params = new URLSearchParams(query).toString();
  const response = await axios.get(`${API_URL}/attendance?${params}`);
  return response.data;
};

export const getAttendanceById = async (id) => {
  const response = await axios.get(`${API_URL}/attendance/${id}`);
  return response.data;
};

export const updateAttendance = async (id, data) => {
  const response = await axios.put(`${API_URL}/attendance/${id}`, data);
  return response.data;
};

export const getDailyReport = async (date, departmentId) => {
  const response = await axios.get(`${API_URL}/attendance/report/daily`, {
    params: { date, departmentId },
  });
  return response.data;
};
