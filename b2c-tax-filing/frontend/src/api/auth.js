import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  withCredentials: true,
});

export const register = (data) => api.post('/api/auth/register', data);
export const login = (data) => api.post('/api/auth/login', data);
export const logout = () => api.post('/api/auth/logout');
export const getProfile = () => api.get('/api/auth/profile');

export const getPersonalDetails = () => api.get('/api/personal-details');
export const savePersonalDetails = (data) => api.post('/api/personal-details', data);

export const getEmployeeDetails = () => api.get('/api/employee-details');
export const saveEmployeeDetails = (data) => api.post('/api/employee-details', data);

export const getPaymentDetails = () => api.get('/api/payment-details');
export const savePaymentDetails = (data) => api.post('/api/payment-details', data);

export const getFilingStatus = () => api.get('/api/filing-status');
export const getFilingStatusByEmail = (email) => api.get(`/api/filing-status/by-email?email=${encodeURIComponent(email)}`);
export const saveFilingStatus = (data) => api.post('/api/filing-status', data);

export const searchClientByEmail = (email) => api.get(`/api/client-details/search?email=${encodeURIComponent(email)}`);

export default api;
