import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Separate instance for health checks with optimized timeout
const healthCheckApi = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 5000, // 5 second timeout for quick failure detection
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle network errors
    if (!error.response) {
      console.error('Network Error:', error.message);
      // Show user-friendly message
      showErrorToast('Server is temporarily unavailable. Please try again.');
      return Promise.reject(error);
    }

    // Handle 401 Unauthorized (token expired)
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Clear invalid token
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // Dispatch event to trigger navigation in App component
      window.dispatchEvent(new CustomEvent('api:unauthorized'));
      return Promise.reject(error);
    }

    // Handle 403 Forbidden
    if (error.response.status === 403) {
      showErrorToast('You do not have permission to perform this action.');
      return Promise.reject(error);
    }

    // Handle 404 Not Found
    if (error.response.status === 404) {
      showErrorToast('The requested resource was not found.');
      return Promise.reject(error);
    }

    // Handle 500 Internal Server Error
    if (error.response.status >= 500) {
      showErrorToast('Server error occurred. Please try again later.');
      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

// Retry mechanism with exponential backoff
const retryRequest = async (fn, retries = 3, delay = 1000) => {
  try {
    return await fn();
  } catch (error) {
    if (retries > 0 && (!error.response || error.response.status >= 500)) {
      console.log(`Retrying request... ${retries} attempts left`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return retryRequest(fn, retries - 1, delay * 2);
    }
    throw error;
  }
};

// Health check system
export const healthCheck = async () => {
  try {
    const response = await healthCheckApi.get('/health');
    return response.data;
  } catch (error) {
    // Don't log every failure - just return error status
    return { status: 'error', message: 'Server unreachable' };
  }
};

// Periodic health monitoring - single global interval
let healthCheckInterval = null;
let isHealthMonitoringActive = false;

export const startHealthMonitoring = (intervalMs = 60000) => {
  // Only start one health check interval globally
  if (isHealthMonitoringActive) {
    return;
  }
  isHealthMonitoringActive = true;

  healthCheckInterval = setInterval(async () => {
    const health = await healthCheck();
    if (health.status !== 'ok') {
      console.warn('[Health Monitor] Server health check failed');
      // Don't show toast for every check, only on status change
    }
  }, intervalMs);
};

export const stopHealthMonitoring = () => {
  if (healthCheckInterval) {
    clearInterval(healthCheckInterval);
  }
};

// Error logging system
export const logError = (error, context = {}) => {
  const errorLog = {
    timestamp: new Date().toISOString(),
    error: {
      message: error.message,
      stack: error.stack,
      code: error.code,
    },
    context,
    userAgent: navigator.userAgent,
    url: window.location.href,
  };

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error logged:', errorLog);
  }

  // In production, you would send this to a logging service
  // await api.post('/api/logs/error', errorLog);
};

// Toast notification helpers (will be replaced with actual toast implementation)
let showErrorToast = (message) => {
  console.error('Error:', message);
  // This will be replaced with actual toast when ToastProvider is available
};

let showWarningToast = (message) => {
  console.warn('Warning:', message);
};

// Function to set toast functions from components
export const setToastFunctions = (errorFn, warningFn) => {
  showErrorToast = errorFn;
  showWarningToast = warningFn;
};

// API methods with retry logic
export const apiGet = (url, config = {}) => {
  return retryRequest(() => api.get(url, config));
};

export const apiPost = (url, data = {}, config = {}) => {
  return retryRequest(() => api.post(url, data, config));
};

export const apiPut = (url, data = {}, config = {}) => {
  return retryRequest(() => api.put(url, data, config));
};

export const apiDelete = (url, config = {}) => {
  return retryRequest(() => api.delete(url, config));
};

export default api;
