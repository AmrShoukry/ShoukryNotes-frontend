import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import useDebounce from '../hooks/useDebounce';
import useUpdateSearchParams from '../hooks/useUpdateSearchParams';

export default function NotesSearch() {
  const [searchParams] = useSearchParams();
  const updateSearchParams = useUpdateSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') ?? '');

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    const currentSearch = searchParams.get('search') ?? '';
    if (currentSearch === debouncedSearch) return;

    updateSearchParams(
      {
        page: 1,
        search: debouncedSearch || null,
      },
      { replace: true },
    );
  }, [debouncedSearch, searchParams, updateSearchParams]);

  return (
    <input
      type="search"
      placeholder="Search notes..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="min-w-[200px] max-w-[300px] rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
    />
  );
}
