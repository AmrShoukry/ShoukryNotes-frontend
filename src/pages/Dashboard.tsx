import useDashboard from '../hooks/useDashboard';
import { QueryBoundary } from '../components/QueryBoundary';
import Tag from '../components/Tag';
import type { NoteType } from '../types/note';

type CategoryStat = { _id: string; count: number };

export default function Dashboard() {
  const dashboardQuery = useDashboard();

  return (
    <div className="p-5">
      <QueryBoundary
        isPending={dashboardQuery.isPending}
        refetch={dashboardQuery.refetch}
        error={dashboardQuery.error}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
            <h3 className="mb-2 text-sm font-medium text-[var(--text-muted)]">
              Total Notes
            </h3>
            <p className="text-2xl font-semibold text-[var(--text)]">
              {dashboardQuery?.data?.totalNotes}
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
            <h3 className="mb-2 text-sm font-medium text-[var(--text-muted)]">
              Pinned Notes
            </h3>
            <p className="text-2xl font-semibold text-[var(--text)]">
              {dashboardQuery?.data?.pinnedNotes}
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
            <h3 className="mb-2 text-sm font-medium text-[var(--text-muted)]">
              Categories
            </h3>
            {dashboardQuery?.data?.categoryStats.map((c: CategoryStat) => (
              <div key={c._id} className="text-[var(--text)]">
                {c._id || 'none'}: {c.count}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
          <h3 className="mb-4 text-lg font-medium text-[var(--text)]">
            Latest Notes
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--border)]">
                <tr>
                  <th className="px-4 py-2 font-medium text-[var(--text)]">
                    Title
                  </th>
                  <th className="px-4 py-2 font-medium text-[var(--text)]">
                    Category
                  </th>
                  <th className="px-4 py-2 font-medium text-[var(--text)]">
                    Pinned
                  </th>
                </tr>
              </thead>
              <tbody>
                {dashboardQuery?.data?.latestNotes?.map((note: NoteType) => (
                  <tr
                    key={note._id}
                    className="border-b border-[var(--border)]">
                    <td className="px-4 py-2 text-[var(--text)]">
                      {note.title}
                    </td>
                    <td className="px-4 py-2">
                      <Tag variant="blue">{note.category || 'none'}</Tag>
                    </td>
                    <td className="px-4 py-2 text-[var(--text)]">
                      {note.isPinned ? 'Yes' : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </QueryBoundary>
    </div>
  );
}

