import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import Profile from './pages/auth/Profile';
import EndUserLayout from './pages/endUser/EndUserLayout';
import EndUserDashboard from './pages/endUser/EndUserDashboard';
import ZoneUserDashboard from './pages/zoneUser/ZoneUserDashboard';
import EnterpriseDashboard from './pages/enterprise/EnterpriseDashboard';
import EndUserBills from './pages/endUser/EndUserBills';
import EndUserMeterData from './pages/endUser/EndUserMeterData';
import { useAuthStore } from './contexts/AuthContext';
import { ToastContainer } from 'react-toastify';
import { ThemeProvider } from './contexts/ThemeContext';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const { user } = useAuthStore();

  const ProtectedRoute = ({ children, role }) => {
    if (!user) {
      return <Navigate to="/login" />;
    }
    if (role && user.role !== role) {
      return <Navigate to="/login" />;
    }
    return children;
  };
  return (
    <>
      <ThemeProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
          <Router>
            <Routes>
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />
              <Route path="/profile" element={<Profile />} />

              <Route
                path="/endUser"
                element={
                  <ProtectedRoute role="endUser">
                    <EndUserLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<EndUserDashboard />} />
                <Route path="dashboard" element={<EndUserDashboard />} />
                <Route path="bills" element={<EndUserBills />} />
                <Route path="meter-data" element={<EndUserMeterData />} />
                {/* <Route path="alerts" element={<EndUserAlerts />} />
                <Route path="profile" element={<EndUserProfile />} /> */}
              </Route>

              <Route
                path="/zoneUser"
                element={
                  <ProtectedRoute role="zoneUser">
                    <ZoneUserDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/enterprise"
                element={
                  <ProtectedRoute role="enterprise">
                    <EnterpriseDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
            <ToastContainer />
          </Router>
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
