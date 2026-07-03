import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import type { AxiosError } from 'axios';

import useGetNotes from '../hooks/useGetNotes';
import { useDeleteNote } from '../hooks/useDeleteNote';
import { QueryBoundary } from '../components/QueryBoundary';
import NotesPagination from '../components/NotesPagination';
import useUpdateSearchParams from '../hooks/useUpdateSearchParams';
import NotesSearch from '../components/NotesSearch';
import QuerySelect from '../components/QuerySelect';
import ConfirmDialog from '../components/ConfirmDialog';
import Tag from '../components/Tag';
import toast from 'react-hot-toast';
import type { NoteType } from '../types/note';

const sortableColumns = [
  { key: 'title', label: 'Title' },
  { key: 'category', label: 'Category' },
  { key: 'status', label: 'Status' },
  { key: 'tags', label: 'Tags' },
  { key: 'isPinned', label: 'Pinned' },
  { key: 'createdAt', label: 'Created' },
] as const;

export default function Notes() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || 5;
  const sort = searchParams.get('sort') || 'createdAt';
  const order: 'asc' | 'desc' =
    searchParams.get('order') === 'asc' ? 'asc' : 'desc';
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';
  const category = searchParams.get('category') || '';

  const { data, isPending, refetch, error } = useGetNotes({
    page,
    limit,
    sort,
    order,
    search,
    status,
    category,
  });
  const updateSearchParams = useUpdateSearchParams();
  const deleteMutation = useDeleteNote();

  const handleSort = (field: string) => {
    if (sort === field) {
      updateSearchParams({
        page: 1,
        order: order === 'asc' ? 'desc' : 'asc',
      });
    } else {
      updateSearchParams({ page: 1, sort: field, order: 'asc' });
    }
  };

  const handleDelete = () => {
    if (!deleteId) return;
    deleteMutation.mutate(deleteId, {
      onSuccess: (data) => {
        toast.success(data.message || 'Note deleted successfully');
        queryClient.invalidateQueries({ queryKey: ['notes'] });
        setDeleteId(null);
      },
      onError: (error: Error) => {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(
          axiosError.response?.data?.message ||
            error.message ||
            'Failed to delete note',
        );
      },
    });
  };

  const sortIndicator = (field: string) => {
    if (sort !== field) return '';
    return order === 'asc' ? ' ↑' : ' ↓';
  };

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Notes</h2>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-grow flex-wrap items-center gap-4">
          <NotesSearch />
          <QuerySelect
            queryKey="status"
            className="w-44"
            options={[
              { value: 'DEFAULT_SELECTION', label: 'Select A Status' },
              { value: 'todo', label: 'Todo' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'done', label: 'Done' },
            ]}
          />
          <QuerySelect
            queryKey="category"
            className="w-44"
            options={[
              { value: 'DEFAULT_SELECTION', label: 'Select A Category' },
              { value: 'work', label: 'Work' },
              { value: 'personal', label: 'Personal' },
            ]}
          />
        </div>
        <button
          type="button"
          onClick={() => navigate('/notes/new')}
          className="rounded bg-[var(--primary)] px-4 py-2 text-white hover:bg-[var(--primary-hover)]">
          Create Note
        </button>
      </div>

      <QueryBoundary isPending={isPending} refetch={refetch} error={error}>
        {data?.data?.length === 0 ? (
          <p className="py-10 text-center text-[var(--text-muted)]">
            No notes found
          </p>
        ) : (
          <>
            <div className="overflow-x-auto rounded border border-[var(--border)]">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead className="border-b border-[var(--border)] bg-[var(--surface)]">
                  <tr>
                    {sortableColumns.map((col) => (
                      <th
                        key={col.key}
                        className="cursor-pointer px-4 py-3 font-medium text-[var(--text)] hover:bg-[var(--border)]"
                        onClick={() => handleSort(col.key)}>
                        {col.label}
                        {sortIndicator(col.key)}
                      </th>
                    ))}
                    <th className="px-4 py-3 font-medium text-[var(--text)]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data?.data?.map((note: NoteType) => (
                    <tr
                      key={note._id}
                      className="border-b border-[var(--border)] hover:bg-[var(--surface)]">
                      <td className="max-w-[200px] truncate px-4 py-3 text-[var(--text)]">
                        {note.title}
                      </td>
                      <td className="px-4 py-3">
                        <Tag variant="blue">{note.category}</Tag>
                      </td>
                      <td className="px-4 py-3">
                        <Tag>{note.status}</Tag>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {note.tags?.split(',').map((tag: string) => (
                            <Tag key={tag.trim()}>{tag.trim()}</Tag>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {note.isPinned ? (
                          <Tag variant="gold">Pinned</Tag>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">
                        {dayjs(note.createdAt).format('MMM D, YYYY h:mm A')}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => navigate(`/notes/${note._id}`)}
                            className="rounded px-2 py-1 text-sm text-[var(--primary)] hover:bg-[var(--border)]">
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              navigate(`/notes/${note._id}/edit`)
                            }
                            className="rounded px-2 py-1 text-sm text-[var(--text)] hover:bg-[var(--border)]">
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteId(note._id)}
                            className="rounded px-2 py-1 text-sm text-[var(--danger)] hover:bg-[var(--border)]">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-center">
              <NotesPagination
                page={page}
                limit={limit}
                total={data?.pagination.total || 0}
              />
            </div>
          </>
        )}
      </QueryBoundary>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete note?"
        description="This action cannot be undone."
        loading={deleteMutation.isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
