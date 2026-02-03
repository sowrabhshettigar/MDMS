import { useState } from 'react';
import { useAuthStore } from '../../auth/services/authStore';
import WelcomeCard from '../components/WelcomeCard';
import StatsCard from '../components/StatsCard';
import ConsumptionChart from '../components/ConsumptionChart';
import QuickActions from '../components/QuickActions';
import { useDashboardData } from '../hooks/useDashboardData';

const Dashboard = () => {
  const { user } = useAuthStore();
  const [activeChartTab, setActiveChartTab] = useState('Day');
  const { data, isLoading } = useDashboardData();

  const handleTabChange = (tab: string) => {
    setActiveChartTab(tab);
  };

  const quickActions = [
    { label: 'Pay Bill', icon: '💳' },
    { label: 'View Bill History', icon: '📊' },
    { label: 'View Detailed Usage', icon: '🔍' },
    { label: 'Message Notifications', icon: '📱' },
  ];

  if (isLoading || !data) {
      return <div className="p-10 text-center">Loading dashboard data...</div>;
  }

  // Use data from hook, fallback to user store for email if needed
  const userData = {
      ...data.userData,
      email: user?.email || 'User'
  };

  // Filter chart data based on active tab
  const currentChartData = data.chartData[activeChartTab as keyof typeof data.chartData] || [];

  return (
    <div className="max-w-7xl mx-auto font-sans transition-colors duration-300 text-gray-900 dark:text-white">
      <WelcomeCard
        userEmail={userData.email}
        currentDate={userData.currentDate}
        location={userData.location}
        lastSyncedTime={userData.lastSyncedTime}
        dataSource={userData.dataSource}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {data.statsData.map((stat: any, index: number) => (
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
      <ConsumptionChart 
        activeTab={activeChartTab} 
        onTabChange={handleTabChange} 
        chartData={currentChartData}
      />
      <QuickActions actions={quickActions} />
    </div>
  );
};

export default Dashboard;
