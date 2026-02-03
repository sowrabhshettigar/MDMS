import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { SidebarItem } from './Sidebar';

interface AppLayoutProps {
  userType: 'endUser' | 'zoneUser' | 'enterprise';
  sidebarItems: SidebarItem[];
}

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
    className="h-full"
  >
    {children}
  </motion.div>
);

const AppLayout = ({ userType, sidebarItems }: AppLayoutProps) => {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-dark-bg transition-colors duration-300 overflow-hidden">
      {/* Sidebar - fixed width */}
      <Sidebar items={sidebarItems} userType={userType} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 relative scroll-smooth">
          {/* Animated Background Blobs for Dashboard Feel */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
             <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-brand-200/20 dark:bg-brand-900/10 rounded-full blur-[120px]" />
             <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-[100px]" />
          </div>

          {/* Actual Page Content */}
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <AnimatePresence mode="wait">
              <PageWrapper key={location.pathname}>
                <Outlet />
              </PageWrapper>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
