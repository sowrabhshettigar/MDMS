import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginAPI } from '../../services/authAPI';
import { toast } from 'react-toastify';
import { useAuthStore } from '../../contexts/AuthContext';
import Header from '../../components/layout/Header';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await loginAPI({ email, password });

      if (response.data.success) {
        toast.success(response.data.message);
        login(response.data.user, response.data.token);

        if (response.data.user.role === 'endUser') {
          navigate('/endUser');
        } else if (response.data.user.role === 'zoneUser') {
          navigate('/zoneUser');
        } else {
          navigate('/enterprise');
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-green-200">
      <Header />
      <main className="flex-1 flex flex-col justify-center items-center px-4">
        <div className="w-full max-w-md text-center bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-green-200/50">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">Login Form</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email"
                className="w-full h-12 bg-white border border-green-300 rounded-full px-5 placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Password"
                className="w-full h-12 bg-white border border-green-300 rounded-full px-5 placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="flex justify-end -mt-3">
              <Link
                to="/forgot-password"
                className="text-sm text-green-700 font-semibold hover:underline hover:text-green-800 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-green-600 h-5 w-5 rounded focus:ring-green-500"
              />
              <label htmlFor="rememberMe" className="text-sm text-gray-700">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-full bg-green-600 text-white font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <div className="text-center">
              <Link
                to="/register"
                className="text-sm text-gray-600 hover:text-green-700 hover:underline transition-colors"
              >
                Don't have an account? Register
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default Login;
