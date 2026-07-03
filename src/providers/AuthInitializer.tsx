import { useSelector } from 'react-redux';
import useMe from '../hooks/useMe';
import Spinner from '../components/Spinner';
import type { RootState } from '../store';
import type React from 'react';

export default function AuthInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const { token } = useSelector((state: RootState) => state.auth);
  const { isPending } = useMe(!!token);

  if (!token) {
    return <>{children}</>;
  }

  if (isPending) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return <>{children}</>;
}
