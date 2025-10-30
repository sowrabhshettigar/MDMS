import React from 'react';
import { useAuthStore } from '../../contexts/AuthContext';
import ProfileIcon from '../ui/ProfileIcon.jsx';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full h-[41px] bg-green-600 bg-opacity-97">
      <div className="flex items-center justify-between h-full px-4">
        <div className="text-lg font-semibold text-black">MDMS</div>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <button onClick={handleLogout} className="text-sm text-black-600 hover:text-blue-800">
                Logout
              </button>
              <button onClick={() => navigate('/profile')} className="p-1">
                <ProfileIcon />
              </button>
            </>
          ) : (
            <></>
          )}

          <>
            <div className="relative">
              <select className="bg-transparent border-none focus:outline-none text-sm">
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
            </div>
          </>
        </div>
      </div>
    </header>
  );
};

export default Header;
