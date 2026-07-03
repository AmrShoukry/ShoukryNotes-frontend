import { useQuery } from '@tanstack/react-query';
import { getDashboardData } from '../services/dashboard';

const useDashboard = () => {
  const query = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => getDashboardData(),
  });

  return query;
};

export default useDashboard;

