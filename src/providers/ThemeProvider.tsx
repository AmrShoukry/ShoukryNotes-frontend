import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme: mode } = useSelector((state: RootState) => state.theme);

  useEffect(() => {
    localStorage.setItem('theme', mode);
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  return <>{children}</>;
}

