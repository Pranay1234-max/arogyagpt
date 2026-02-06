import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    // Do not attach token for auth endpoints to prevent 403s from stale invalid tokens
    if (token && !config.url.includes('/auth/')) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check for 401 (Unauthorized) - Token expired or invalid
    if (error.response && error.response.status === 401) {
      console.warn(`401 Unauthorized on ${error.config.url}. Redirecting to login.`);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    // Check for 403 (Forbidden) - Authenticated but not allowed
    if (error.response && error.response.status === 403) {
      console.warn(`403 Forbidden on ${error.config.url}.`);
      // Do NOT logout automatically on 403
    }
    return Promise.reject(error);
  }
);

export default api;
