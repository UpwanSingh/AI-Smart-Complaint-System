/**
 * API Service
 * Centralized Axios instance for all API calls
 * Automatically attaches JWT token to requests
 * @module services/api
 */

import axios from 'axios';

// Base URL — uses Vite proxy in development, env variable in production
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Request interceptor - attach JWT token to every request
 */
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response interceptor - handle auth errors globally
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// --- Auth API ---
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me')
};

// --- Complaints API ---
export const complaintsAPI = {
  add: (data) => api.post('/complaints', data),
  getAll: (category) =>
    api.get(`/complaints${category ? `?category=${category}` : ''}`),
  getById: (id) => api.get(`/complaints/${id}`),
  update: (id, data) => api.put(`/complaints/${id}`, data),
  delete: (id) => api.delete(`/complaints/${id}`),
  search: (location) => api.get(`/complaints/search?location=${location}`)
};

// --- AI API ---
export const aiAPI = {
  analyze: (data) => api.post('/ai/analyze', data)
};

export default api;
