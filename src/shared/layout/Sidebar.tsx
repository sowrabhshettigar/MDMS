import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Receipt, Activity, Bell, UserCircle, LogOut, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../../features/auth/services/authStore';

export interface SidebarItem {
  name: string;
  path: string;
  icon?: any;
}

interface SidebarProps {
  items: SidebarItem[];
  userType: 'endUser' | 'zoneUser' | 'enterprise';
}

const Sidebar = ({ items, userType }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuthStore();

  const isActive = (itemPath: string) => {
    const currentPath = location.pathname;
    const targetPath = `/${userType}/${itemPath}`;
    return currentPath === targetPath || (itemPath === 'dashboard' && currentPath === `/${userType}`);
  };

  // Map icon strings (if any) to actual components, or define them here for now
  const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'dashboard': return <LayoutDashboard size={20} />;
      case 'bills & payments': return <Receipt size={20} />;
      case 'meter data': return <Activity size={20} />;
      case 'alerts & notifications': return <Bell size={20} />;
      case 'profile & settings': return <UserCircle size={20} />;
      default: return <ChevronRight size={20} />;
    }
  };

  return (
    <div className="w-72 h-full flex flex-col glass-panel border-r border-gray-200 dark:border-gray-800 z-20 transition-colors duration-300">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-500/30">
          M
        </div>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-400">
          MDMS
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-2 py-4">
        {items.map((item) => {
          const active = isActive(item.path);
          return (
            <motion.div
              key={item.path}
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(item.path)}
              className={`
                group flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-300 relative overflow-hidden
                ${active 
                  ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 font-semibold shadow-sm' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200'
                }
              `}
            >
              {active && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500 rounded-r-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
              <span className={`transition-colors duration-300 ${active ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300'}`}>
                {getIcon(item.name)}
              </span>
              <span>{item.name}</span>
            </motion.div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100 dark:border-gray-800/50">
        <button 
            onClick={() => {
                logout();
                navigate('/login');
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all duration-300 opacity-80 hover:opacity-100"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
