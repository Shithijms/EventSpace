import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // Nginx will proxy this to the backend
});

// Attach JWT token to admin requests automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
