export interface User {
  id: string;
  email: string;
  role: 'endUser' | 'zoneUser' | 'enterprise';
  name?: string;
  avatar?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user: User;
  token: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  getToken: () => string | null;
}
