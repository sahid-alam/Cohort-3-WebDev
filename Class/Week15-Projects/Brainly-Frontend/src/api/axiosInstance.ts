import axios from 'axios';
import { BackendUrl } from '../Config';

const axiosInstance = axios.create({
  baseURL: BackendUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && token !== 'null' && token !== 'undefined') {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle auth errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle authentication errors
      if (status === 401) {
        // Token invalid or expired
        localStorage.removeItem('token');
        window.location.href = '/signin';

        // Show user-friendly message
        console.error('Authentication failed:', data.message);
      } else if (status === 403) {
        // Forbidden - user doesn't have permission
        console.error('Access forbidden:', data.message);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
