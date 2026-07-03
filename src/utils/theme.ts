export function getInitialTheme(): 'light' | 'dark' {
  const saved = localStorage.getItem('theme');

  if (saved === 'light' || saved === 'dark') {
    return saved;
  }

  return getSystemTheme();
}

export const getSystemTheme = (): 'light' | 'dark' =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
