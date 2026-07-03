interface QueryBoundaryProps {
  isPending: boolean;
  error: Error | null;
  refetch: () => void;
  children: React.ReactNode;
}

export function QueryBoundary({
  isPending,
  error,
  refetch,
  children,
}: QueryBoundaryProps) {
  if (isPending) {
    return (
      <div className="flex items-center justify-center p-10">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--primary)]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded border border-red-300 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950">
        <p className="font-medium text-red-700 dark:text-red-400">
          Failed to load data
        </p>
        <p className="mt-1 text-sm text-red-600 dark:text-red-300">
          {error.message || 'Something went wrong'}
        </p>
        <button
          type="button"
          onClick={refetch}
          className="mt-3 rounded bg-[var(--primary)] px-4 py-2 text-sm text-white hover:bg-[var(--primary-hover)]">
          Retry
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
