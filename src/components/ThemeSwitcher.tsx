import { useDispatch, useSelector } from 'react-redux';
import { setTheme } from '../slices/themeSlice';
import type { RootState } from '../store';

type ThemeSwitcherProps = {
  className?: string;
  onChange?: () => void;
};

export default function ThemeSwitcher({
  className = '',
  onChange,
}: ThemeSwitcherProps) {
  const dispatch = useDispatch();
  const { theme } = useSelector((state: RootState) => state.theme);

  const selectTheme = (value: 'light' | 'dark') => {
    dispatch(setTheme(value));
    onChange?.();
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <button
        type="button"
        onClick={() => selectTheme('light')}
        className={`rounded px-3 py-1.5 text-sm ${
          theme === 'light'
            ? 'bg-[var(--primary)] text-white'
            : 'text-[var(--text)] hover:bg-[var(--border)]'
        }`}>
        Light
      </button>
      <button
        type="button"
        onClick={() => selectTheme('dark')}
        className={`rounded px-3 py-1.5 text-sm ${
          theme === 'dark'
            ? 'bg-[var(--primary)] text-white'
            : 'text-[var(--text)] hover:bg-[var(--border)]'
        }`}>
        Dark
      </button>
    </div>
  );
}
