// src/pages/auth/ForgotPassword.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Header from '../../components/layout/Header';
import { forgotPasswordAPI } from '../../services/authAPI';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await forgotPasswordAPI(email); // ✅ CALL REAL API
      if (response.data.success) {
        toast.success(response.data.message);

        if (response.data.resetUrl) {
          console.log('Reset URL:', response.data.resetUrl);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-300 
      bg-gradient-to-br from-green-50 to-green-200 
      dark:from-gray-900 dark:to-gray-800 dark:text-white"
    >
      <Header />
      <main className="flex-1 flex flex-col justify-center items-center px-4">
        <div
          className="w-full max-w-md text-center 
  bg-white/90 dark:bg-gray-800/90 
  backdrop-blur-sm p-8 rounded-2xl shadow-lg 
  border border-green-200/50 dark:border-gray-700
  transition-colors duration-300"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-8 dark:text-white">Forgot Password</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-12 bg-white dark:bg-gray-700 border 
          border-green-300 dark:border-gray-600 rounded-full px-5 
          placeholder:text-gray-500 dark:placeholder:text-gray-300 
          text-gray-900 dark:text-white 
          outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent 
          transition-all duration-200"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-full bg-green-600 text-white font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>

            <div className="text-center">
              <Link
                to="/login"
                className="text-sm text-gray-600 hover:text-green-700 hover:underline transition-colors dark:text-white hover:dark:text-green-400"
              >
                Back to Login
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;
