import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useGetNote from '../hooks/useGetNote';
import { useDeleteNote } from '../hooks/useDeleteNote';
import { useQueryClient } from '@tanstack/react-query';
import { QueryBoundary } from '../components/QueryBoundary';
import { useSelector } from 'react-redux';
import MDEditor from '@uiw/react-md-editor';
import ConfirmDialog from '../components/ConfirmDialog';
import Tag from '../components/Tag';
import toast from 'react-hot-toast';
import type { RootState } from '../store';

export default function NotePreview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useSelector((state: RootState) => state.theme);
  const [showDelete, setShowDelete] = useState(false);

  const { data: note, isPending, refetch, error } = useGetNote(id!);
  const queryClient = useQueryClient();
  const deleteNoteMutation = useDeleteNote();

  const handleDelete = () => {
    deleteNoteMutation.mutate(id!, {
      onSuccess: () => {
        toast.success('Note deleted successfully');
        queryClient.invalidateQueries({ queryKey: ['notes'] });
        navigate('/notes');
      },
      onError: () => {
        toast.error('Failed to delete note');
      },
    });
  };

  return (
    <div className="flex justify-center p-6">
      <QueryBoundary isPending={isPending} refetch={refetch} error={error}>
        <div className="w-full max-w-[850px] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
          <button
            type="button"
            onClick={() => navigate('/notes')}
            className="mb-6 rounded border border-[var(--border)] px-4 py-2 text-sm text-[var(--text)] hover:bg-[var(--border)]">
            Back to Notes
          </button>

          <div className="mb-6 flex items-center gap-2">
            <h2 className="m-0 text-2xl font-semibold text-[var(--text)]">
              {note?.title}
            </h2>
            {note?.isPinned && <span className="text-yellow-500">📌</span>}
          </div>
          <p className="mb-6 text-sm text-[var(--text-muted)]">Note Details</p>

          <div className="mb-6 overflow-hidden rounded border border-[var(--border)]">
            <div className="flex border-b border-[var(--border)]">
              <span className="w-32 shrink-0 bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-muted)]">
                Category
              </span>
              <span className="px-4 py-3">
                <Tag variant="blue">{note?.category}</Tag>
              </span>
            </div>
            <div className="flex border-b border-[var(--border)]">
              <span className="w-32 shrink-0 bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-muted)]">
                Status
              </span>
              <span className="px-4 py-3">
                <Tag variant="green">{note?.status}</Tag>
              </span>
            </div>
            <div className="flex">
              <span className="w-32 shrink-0 bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-muted)]">
                Tags
              </span>
              <span className="flex flex-wrap gap-1 px-4 py-3">
                {note?.tags.split(',').map((tag: string) => (
                  <Tag key={tag.trim()}>{tag.trim()}</Tag>
                ))}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="mb-3 text-lg font-medium text-[var(--text)]">
              Content
            </h3>
            <MDEditor.Markdown
              source={note?.content}
              data-color-mode={theme}
            />
          </div>

          <div className="flex gap-3 border-t border-[var(--border)] pt-4">
            <button
              type="button"
              onClick={() => navigate(`/notes/${id}/edit`)}
              className="rounded border border-[var(--border)] px-4 py-2 text-sm text-[var(--text)] hover:bg-[var(--border)]">
              Edit
            </button>
            <button
              type="button"
              onClick={() => setShowDelete(true)}
              className="rounded border border-[var(--danger)] px-4 py-2 text-sm text-[var(--danger)] hover:bg-red-50 dark:hover:bg-red-950">
              Delete
            </button>
          </div>
        </div>
      </QueryBoundary>

      <ConfirmDialog
        open={showDelete}
        title="Delete this note?"
        description="This action cannot be undone."
        loading={deleteNoteMutation.isPending}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  );
}
