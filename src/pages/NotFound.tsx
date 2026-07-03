import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="text-center">
        <p className="text-6xl font-bold text-[var(--text-muted)]">404</p>
        <h1 className="mt-4 text-xl font-semibold text-[var(--text)]">
          Page not found
        </h1>
        <p className="mt-2 text-[var(--text-muted)]">
          Sorry, the page you visited does not exist.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-block rounded bg-[var(--primary)] px-6 py-2 text-white hover:bg-[var(--primary-hover)]">
          Back Home
        </Link>
      </div>
    </div>
  );
}
