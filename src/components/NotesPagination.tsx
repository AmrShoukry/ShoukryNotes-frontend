import { useState } from 'react';
import useUpdateSearchParams from '../hooks/useUpdateSearchParams';

type NotesPaginationProps = {
  page: number;
  limit: number;
  total: number;
};

const PAGE_SIZE_OPTIONS = [1, 5, 10, 20, 50];

export default function NotesPagination({
  page,
  limit,
  total,
}: NotesPaginationProps) {
  const updateSearchParams = useUpdateSearchParams();
  const [jumpPage, setJumpPage] = useState('');

  const totalPages = Math.max(1, Math.ceil(total / limit));
  const rangeStart = total === 0 ? 0 : (page - 1) * limit + 1;
  const rangeEnd = Math.min(page * limit, total);

  const goToPage = (newPage: number) => {
    updateSearchParams({ page: newPage });
  };

  const handleJump = () => {
    const num = Number(jumpPage);
    if (num >= 1 && num <= totalPages) {
      goToPage(num);
      setJumpPage('');
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <span className="text-sm text-[var(--text-muted)]">
        {rangeStart}-{rangeEnd} of {total} notes
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => goToPage(page - 1)}
          className="rounded border border-[var(--border)] px-3 py-1 text-sm disabled:opacity-40 hover:bg-[var(--border)]">
          Prev
        </button>
        <span className="text-sm text-[var(--text)]">
          {page} / {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => goToPage(page + 1)}
          className="rounded border border-[var(--border)] px-3 py-1 text-sm disabled:opacity-40 hover:bg-[var(--border)]">
          Next
        </button>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={1}
          max={totalPages}
          placeholder="Page"
          value={jumpPage}
          onChange={(e) => setJumpPage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleJump()}
          className="w-16 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-sm text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
        />
        <button
          type="button"
          onClick={handleJump}
          className="rounded border border-[var(--border)] px-3 py-1 text-sm hover:bg-[var(--border)]">
          Go
        </button>
      </div>

      <select
        value={limit}
        onChange={(e) => {
          updateSearchParams({
            page: 1,
            limit: Number(e.target.value),
          });
        }}
        className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-sm text-[var(--text)]">
        {PAGE_SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>
            {size} / page
          </option>
        ))}
      </select>
    </div>
  );
}
