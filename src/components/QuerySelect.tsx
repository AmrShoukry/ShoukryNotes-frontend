import { useSearchParams } from 'react-router-dom';

import useUpdateSearchParams from '../hooks/useUpdateSearchParams';

type Option = {
  value: string;
  label: string;
};

type QuerySelectProps = {
  queryKey: string;
  placeholder?: string;
  options: Option[];
  className?: string;
};

export default function QuerySelect({
  queryKey,
  options,
  className = '',
}: QuerySelectProps) {
  const [searchParams] = useSearchParams();
  const updateSearchParams = useUpdateSearchParams();

  const currentValue = searchParams.get(queryKey) ?? '';

  return (
    <select
      value={currentValue || 'DEFAULT_SELECTION'}
      onChange={(e) => {
        const value = e.target.value;
        updateSearchParams({
          page: 1,
          [queryKey]:
            value && value !== 'DEFAULT_SELECTION' ? value : null,
        });
      }}
      className={`rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] ${className}`}>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
