import { Outlet } from 'react-router-dom';
import ThemeSwitcher from '../../components/ThemeSwitcher';
import Logo from '../../components/Logo';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col p-6">
      <div className="flex justify-end">
        <ThemeSwitcher />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-8">
        <Logo />
        <Outlet />
      </div>
    </div>
  );
}
