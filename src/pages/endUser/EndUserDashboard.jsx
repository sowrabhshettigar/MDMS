import React, { useState } from 'react';
import { useAuthStore } from '../../contexts/AuthContext';
import WelcomeCard from '../../components/layout/WelcomeCard';
import StatsCard from '../../components/layout/StatsCard';
import ConsumptionChart from '../../components/layout/ConsumptionChart';
import QuickActions from '../../components/layout/QuickActions';

const EndUserDashboard = () => {
  const { user } = useAuthStore();
  const [activeChartTab, setActiveChartTab] = useState('Day');

  const userData = {
    email: user?.email || 'User',
    date: new Date().toLocaleDateString(),
    currentDate: '11/4/2025',
    location: 'Bangalore North',
    lastsyncedTime: '10:05 AM',
    dataSource: 'Santa Maker #1023',
  };

  const statsData = [
    { title: 'Current Consumption', value: '256 kWh', subtitle: '', status: '' },
    { title: 'This Month`s Bill', value: '1,230', subtitle: 'Due on 12 Oct', status: 'Paid' },
    { title: 'Outstanding Balance', value: '120', subtitle: '', status: 'Providing' },
    { title: 'Last Payment', value: '', subtitle: '', paymentInfo: { paid: 'Paid ₹1,200 on 10 Sep', date: '' } },
  ];

  const quickActions = [
    { label: 'Pay Bill', icon: '💳' },
    { label: 'View Bill History', icon: '📊' },
    { label: 'View Detailed Usage', icon: '🔍' },
    { label: 'Message Notifications', icon: '📱' },
  ];

  const handleTabChange = (tab) => {
    setActiveChartTab(tab);
    console.log(`Fetching data for: ${tab}`);
  };

  return (
    <div className="max-w-7xl mx-auto p-5 font-sans transition-colors duration-300 text-gray-900 dark:text-white">
      {/* Remove bg-white dark:bg-gray-900 from here */}
      <WelcomeCard
        userEmail={userData.email}
        currentDate={userData.currentDate}
        location={userData.location}
        lastSyncedTime={userData.lastsyncedTime}
        dataSource={userData.dataSource}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {statsData.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            status={stat.status}
            paymentInfo={stat.paymentInfo}
          />
        ))}
      </div>
      <ConsumptionChart activeTab={activeChartTab} onTabChange={handleTabChange} chartData={null} />
      <QuickActions actions={quickActions} />
    </div>
  );
};

export default EndUserDashboard;
