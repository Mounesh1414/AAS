import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getAllUsers = async (query = {}) => {
  const params = new URLSearchParams(query).toString();
  const response = await axios.get(`${API_URL}/users?${params}`);
  return response.data;
};

export const getUserById = async (id) => {
  const response = await axios.get(`${API_URL}/users/${id}`);
  return response.data;
};

export const updateUser = async (id, data) => {
  const response = await axios.put(`${API_URL}/users/${id}`, data);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await axios.delete(`${API_URL}/users/${id}`);
  return response.data;
};

export const getDepartments = async () => {
  const response = await axios.get(`${API_URL}/departments`);
  return response.data;
};
