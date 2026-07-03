import { useQuery } from '@tanstack/react-query';
import { getMe } from '../services/user';
import { useEffect } from 'react';
import { AxiosError } from 'axios';
import { useDispatch } from 'react-redux';
import { clearToken } from '../slices/authSlice';

const useMe = (enabled: boolean) => {
  const dispatch = useDispatch();

  const query = useQuery({
    queryKey: ['me'],
    queryFn: getMe,
    enabled,
  });

  useEffect(() => {
    if (query.error instanceof AxiosError) {
      if (query.error.response?.status === 401) {
        dispatch(clearToken());
      }
    }
  }, [query.error, dispatch]);

  return query;
};

export default useMe;

