import { useQuery } from '@tanstack/react-query';
import { getDashboardData } from '../services/dashboard';
import { DashboardData } from '../types';

export const useDashboardData = () => {
  return useQuery<DashboardData>({
    queryKey: ['dashboard'],
    queryFn: getDashboardData
  });
};
