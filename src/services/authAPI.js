import API from './api';

export const registerAPI = (userData) => API.post('/auth/register', userData);
export const loginAPI = (credentials) => API.post('/auth/login', credentials);
export const forgotPasswordAPI = (email) => API.post('/auth/forgot-password', { email });
export const resetPasswordAPI = (token, password) => API.post(`/auth/reset-password/${token}`, { password });
