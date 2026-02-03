export interface ChartDataPoint {
  time?: string;
  day?: string;
  week?: string;
  consumption: number;
}

export interface DashboardData {
  userData: {
    date: string;
    currentDate: string;
    location: string;
    lastSyncedTime: string;
    dataSource: string;
  };
  statsData: {
    title: string;
    value: string;
    subtitle: string;
    status?: string;
    paymentInfo?: {
      paid: string;
      date: string;
    };
  }[];
  chartData: {
    Day: ChartDataPoint[];
    Week: ChartDataPoint[];
    Month: ChartDataPoint[];
  };
}
