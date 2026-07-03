import { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export default function AppToaster() {
  const { theme } = useSelector((state: RootState) => state.theme);

  return (
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          background: theme === 'dark' ? '#262626' : '#ffffff',
          color: theme === 'dark' ? '#fafafa' : '#171717',
          border: `1px solid ${theme === 'dark' ? '#404040' : '#e5e5e5'}`,
        },
      }}
    />
  );
}

