import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';

import Logo from '../../components/Logo';
import ThemeSwitcher from '../../components/ThemeSwitcher';
import { clearToken } from '../../slices/authSlice';
import useMe from '../../hooks/useMe';
import { QueryBoundary } from '../../components/QueryBoundary';

const navItems = [
  { key: '/dashboard', label: 'Dashboard' },
  { key: '/notes', label: 'Notes' },
];

export default function ProtectedLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const meQuery = useMe(true);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const handleLogout = () => {
    Cookies.remove('accessToken');
    dispatch(clearToken());
    toast.success('Logged out successfully!');
    navigate('/login');
    setDrawerOpen(false);
  };

  const handleMenuClick = (key: string) => {
    navigate(key);
    setDrawerOpen(false);
  };

  const headerButtonClass =
    'rounded px-3 py-1.5 text-sm text-[var(--text)] hover:bg-[var(--border)]';

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      <header className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--header-bg)] px-4 py-3">
        <div
          className={`${isMobile ? 'flex items-center gap-3 w-full' : 'flex items-center gap-3'}`}>
          <Logo />
          {isMobile && (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="rounded p-2 hover:bg-[var(--border)] ml-auto flex">
              Menu
            </button>
          )}
        </div>

        {!isMobile && (
          <nav className="flex gap-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleMenuClick(item.key)}
                className={`rounded px-4 py-2 text-sm ${
                  location.pathname === item.key
                    ? 'font-semibold text-[var(--primary)]'
                    : 'text-[var(--text)] hover:bg-[var(--border)]'
                }`}>
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {!isMobile && (
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <QueryBoundary
              isPending={meQuery.isPending}
              refetch={meQuery.refetch}
              error={meQuery.error}>
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className={headerButtonClass}>
                Profile
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded px-3 py-1.5 text-sm text-[var(--danger)] hover:bg-[var(--border)]">
                Logout
              </button>
            </QueryBoundary>
          </div>
        )}
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative w-64 bg-[var(--surface)] p-4 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-semibold text-[var(--text)]">Menu</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded p-1 hover:bg-[var(--border)]">
                Close
              </button>
            </div>

            <nav className="mb-4 flex flex-col gap-1 border-b border-[var(--border)] pb-4">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleMenuClick(item.key)}
                  className={`rounded px-4 py-2 text-left text-sm ${
                    location.pathname === item.key
                      ? 'font-semibold text-[var(--primary)]'
                      : 'text-[var(--text)] hover:bg-[var(--border)]'
                  }`}>
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mb-4 flex flex-col gap-2 border-b border-[var(--border)] pb-4">
              <span className="px-4 text-xs font-medium text-[var(--text-muted)]">
                Theme
              </span>
              <ThemeSwitcher
                className="px-2"
                onChange={() => setDrawerOpen(false)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  navigate('/profile');
                  setDrawerOpen(false);
                }}
                className="rounded px-4 py-2 text-left text-sm text-[var(--text)] hover:bg-[var(--border)]">
                Profile
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded px-4 py-2 text-left text-sm text-[var(--danger)] hover:bg-[var(--border)]">
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <main className={`flex-1 ${isMobile ? 'p-3' : 'p-6'}`}>
        <Outlet />
      </main>
    </div>
  );
}

