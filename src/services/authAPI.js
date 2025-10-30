import API from './api';

export const registerAPI = (userData) => API.post('/auth/register', userData);
export const loginAPI = (credentials) => API.post('/auth/login', credentials);
