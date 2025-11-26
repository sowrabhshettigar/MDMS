import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ items, userType }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (itemPath) => {
    const currentPath = location.pathname;
    const targetPath = `/${userType}/${itemPath}`;

    return currentPath === targetPath || (itemPath === 'dashboard' && currentPath === `/${userType}`);
  };

  const handleNavigation = (itemPath) => {
    navigate(itemPath);
  };

  return (
    <div
      className="w-64 h-full p-4 
                 bg-white dark:bg-gray-800 
                 text-gray-900 dark:text-white 
                 transition-colors duration-300"
    >
      <h1 className="text-2xl font-bold mb-8">MDMS</h1>
      <nav className="space-y-2">
        {items.map((item) => (
          <div
            key={item.path}
            onClick={() => handleNavigation(item.path)}
            className={`py-3 px-4 rounded cursor-pointer transition-colors 
              ${isActive(item.path) ? 'bg-blue-600 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
          >
            {item.name}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
