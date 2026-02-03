import { DashboardData } from '../types';

export const getDashboardData = async (): Promise<DashboardData> => {
  // Mock data for now, replace with actual API call
  // return http.get('/user/dashboard');
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        userData: {
          date: new Date().toLocaleDateString(),
          currentDate: '11/4/2025',
          location: 'Bangalore North',
          lastSyncedTime: '10:05 AM',
          dataSource: 'Santa Maker #1023',
        },
        statsData: [
          { title: 'Current Consumption', value: '256 kWh', subtitle: '', status: '' },
          { title: 'This Month`s Bill', value: '1,230', subtitle: 'Due on 12 Oct', status: 'Paid' },
          { title: 'Outstanding Balance', value: '120', subtitle: '', status: 'Providing' },
          { title: 'Last Payment', value: '', subtitle: '', paymentInfo: { paid: 'Paid ₹1,200 on 10 Sep', date: '' } },
        ],
        chartData: {
          Day: [
            { time: '00:00', consumption: 8 },
            { time: '04:00', consumption: 6 },
            { time: '08:00', consumption: 12 },
            { time: '12:00', consumption: 18 },
            { time: '16:00', consumption: 15 },
            { time: '20:00', consumption: 10 },
            { time: '24:00', consumption: 7 },
          ],
          Week: [
            { day: 'Mon', consumption: 45 },
            { day: 'Tue', consumption: 52 },
            { day: 'Wed', consumption: 48 },
            { day: 'Thu', consumption: 55 },
            { day: 'Fri', consumption: 60 },
            { day: 'Sat', consumption: 65 },
            { day: 'Sun', consumption: 50 },
          ],
          Month: [
            { week: 'Week 1', consumption: 280 },
            { week: 'Week 2', consumption: 320 },
            { week: 'Week 3', consumption: 300 },
            { week: 'Week 4', consumption: 350 },
          ]
        }
      });
    }, 500);
  });
};
