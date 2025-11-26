import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';

const EndUserLayout = () => {
  const sidebarItems = [
    { name: 'Dashboard', path: 'dashboard' },
    { name: 'Bills & Payments', path: 'bills' },
    { name: 'Meter Data', path: 'meter-data' },
    { name: 'Alerts & Notifications', path: 'alerts' },
    { name: 'Profile & Settings', path: 'profile' },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <div className="flex flex-1 pt-[41px]">
        <Sidebar items={sidebarItems} userType="endUser" />
        <main className="flex-1 overflow-auto bg-gray-100 dark:bg-gray-900 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default EndUserLayout;
