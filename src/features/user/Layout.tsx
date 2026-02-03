import AppLayout from '../../shared/layout/AppLayout';

const UserLayout = () => {
  const sidebarItems = [
    { name: 'Dashboard', path: 'dashboard' },
    { name: 'Bills & Payments', path: 'bills' },
    { name: 'Meter Data', path: 'meter-data' },
    { name: 'Alerts & Notifications', path: 'alerts' },
    { name: 'Profile & Settings', path: 'profile' },
  ];

  return <AppLayout userType="endUser" sidebarItems={sidebarItems} />;
};

export default UserLayout;
