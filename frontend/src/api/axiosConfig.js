import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Handle response errors
api.interceptors.response.use((response) => {
  return response;
}, (error) => {
  // Login disabled - no redirect on 401 errors
  // Just log the error if needed
  if (error.response?.status === 401) {
    console.warn('Unauthorized request - login is disabled');
  }
  return Promise.reject(error);
});

export default api;
