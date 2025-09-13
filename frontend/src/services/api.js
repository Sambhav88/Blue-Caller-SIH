import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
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

// Handle token expiry
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('api/auth/signin', credentials),
  register: (userData) => api.post('api/auth/signup', userData),
};

// Service APIs
export const serviceAPI = {
  getAll: () => api.get('/services'),
  getWorkersByService: (serviceId, location) => 
    api.get(`/services/${serviceId}/workers`, { params: location }),
};

// Customer APIs
export const customerAPI = {
  createBooking: (bookingData) => api.post('/customer/bookings', bookingData),
  getBookings: () => api.get('/customer/bookings'),
  makePayment: (bookingId, paymentMethod) => 
    api.post(`/customer/bookings/${bookingId}/payment`, null, { 
      params: { paymentMethod } 
    }),
  rateBooking: (bookingId, rating, review) => 
    api.post(`/customer/bookings/${bookingId}/rate`, null, { 
      params: { rating, review } 
    }),
};

// Worker APIs
export const workerAPI = {
  getNearbyBookings: (radius = 10) => 
    api.get('/worker/bookings/nearby', { params: { radius } }),
  getBookings: () => api.get('/worker/bookings'),
  acceptBooking: (bookingId) => api.post(`/worker/bookings/${bookingId}/accept`),
  rejectBooking: (bookingId) => api.post(`/worker/bookings/${bookingId}/reject`),
  completeBooking: (bookingId) => api.post(`/worker/bookings/${bookingId}/complete`),
  getWallet: () => api.get('/worker/wallet'),
};

// Admin APIs
export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  getCustomers: () => api.get('/admin/users/customers'),
  getWorkers: () => api.get('/admin/users/workers'),
  updateUserStatus: (userId, isActive) => 
    api.put(`/admin/users/${userId}/status`, null, { params: { isActive } }),
  
  getServices: () => api.get('/admin/services'),
  createService: (serviceData) => api.post('/admin/services', serviceData),
  updateService: (serviceId, serviceData) => 
    api.put(`/admin/services/${serviceId}`, serviceData),
  
  getCommissionRate: () => api.get('/admin/commission/rate'),
  settleCommission: (workerId, amount) => 
    api.post('/admin/commission/settle', null, { params: { workerId, amount } }),
  
  getDashboard: () => api.get('/admin/reports/dashboard'),
  getAllBookings: () => api.get('/admin/reports/bookings'),
  getAllPayments: () => api.get('/admin/reports/payments'),
};

export default api;