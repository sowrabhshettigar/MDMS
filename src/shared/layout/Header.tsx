import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../features/auth/services/authStore';
import { useTheme } from '../hooks/useTheme';
import { Sun, Moon, Bell, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 w-full h-20 px-8 flex items-center justify-between glass-panel border-b border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-dark-bg/50 backdrop-blur-md">
      {/* Search Bar (Functional Visual Only) */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-brand-500 transition-colors duration-300" size={18} />
          <input 
            type="text" 
            placeholder="Search for notifications, bills, usage..." 
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100/50 dark:bg-gray-800/50 border border-transparent focus:border-brand-500/50 rounded-xl text-sm outline-none transition-all duration-300 focus:bg-white dark:focus:bg-dark-card focus:shadow-lg focus:shadow-brand-500/10 dark:text-gray-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-4">
        {/* Notifications */}
        <button className="relative p-2.5 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-all duration-300 hover:text-brand-600">
           <Bell size={20} />
           <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-dark-bg"></span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
            className="p-2.5 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-all duration-300 hover:text-brand-600 active:scale-95"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Profile Dropdown Trigger */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700 ml-2">
            <div className="text-right hidden md:block">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">{user?.name || user?.email || 'User'}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role || 'Guest'}</p>
            </div>
            <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/profile')}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-500 to-teal-500 p-0.5"
            >
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center">
                   {user?.avatar ? (
                       <img src={user.avatar} alt="Profile" className="w-full h-full rounded-full object-cover" />
                   ) : (
                       <User size={20} className="text-brand-600 dark:text-brand-400" />
                   )}
                </div>
            </motion.button>
        </div>
      </div>
    </header>
  );
};

export default Header;
