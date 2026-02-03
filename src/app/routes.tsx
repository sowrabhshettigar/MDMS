import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../features/auth/pages/Login';
import Register from '../features/auth/pages/Register';
import ForgotPassword from '../features/auth/pages/ForgotPassword';
import ResetPassword from '../features/auth/pages/ResetPassword';
import UserLayout from '../features/user/Layout';
import UserDashboard from '../features/user/pages/Dashboard';
import Bills from '../features/user/pages/Bills';
import MeterData from '../features/user/pages/MeterData';
import Alerts from '../features/user/pages/Alerts';
import Profile from '../features/user/pages/Profile';
import ZoneDashboard from '../features/zone/pages/Dashboard';
import AdminDashboard from '../features/admin/pages/Dashboard'; // Enterprise
import { useAuthStore } from '../features/auth/services/authStore';
import { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  role?: string;
}

const ProtectedRoute = ({ children, role }: ProtectedRouteProps) => {
  const { user } = useAuthStore();

  if (!user) {
    return <Navigate to="/login" />;
  }
  if (role && user.role !== role) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      
      {/* Shared/Generic Profile Route if needed, or redirect */}
      <Route path="/profile" element={<Navigate to="/endUser/profile" />} /> 

      <Route
        path="/endUser"
        element={
          <ProtectedRoute role="endUser">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<UserDashboard />} />
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="bills" element={<Bills />} />
        <Route path="meter-data" element={<MeterData />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route
        path="/zoneUser"
        element={
          <ProtectedRoute role="zoneUser">
            <ZoneDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/enterprise"
        element={
          <ProtectedRoute role="enterprise">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};
