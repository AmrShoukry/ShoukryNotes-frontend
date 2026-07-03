import { useCallback } from 'react';
import {
  type NavigateOptions,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';

const useUpdateSearchParams = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const updateSearchParams = useCallback(
    (
      updates: Record<string, string | number | null>,
      options?: NavigateOptions,
    ) => {
      const params = new URLSearchParams(searchParams);

      // biome-ignore lint/complexity/noForEach: <explanation>
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === '') {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      navigate({ search: params.toString() }, options);
    },
    [navigate, searchParams],
  );
  return updateSearchParams;
};

export default useUpdateSearchParams;

