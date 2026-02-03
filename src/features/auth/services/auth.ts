import http from '../../../services/http';
import { LoginResponse, User } from '../types';

export const registerAPI = (userData: Partial<User> & { password: string }) => 
  http.post('/auth/register', userData);

export const loginAPI = (credentials: { email: string; password: string }) => 
  http.post<LoginResponse>('/auth/login', credentials);

export const forgotPasswordAPI = (email: string) => 
  http.post('/auth/forgot-password', { email });

export const resetPasswordAPI = (token: string, password: string) => 
  http.post(`/auth/reset-password/${token}`, { password });
