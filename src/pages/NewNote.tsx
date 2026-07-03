import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { AxiosError } from 'axios';

import { noteSchema } from '../schemas/note.schema';
import { useCreateNote } from '../hooks/useCreateNote';
import MDEditor from '@uiw/react-md-editor';
import toast from 'react-hot-toast';
import type { CreateNoteType } from '../types/note';
import type { RootState } from '../store';

const inputClass =
  'w-full rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] disabled:opacity-50';

export default function NewNote() {
  const navigate = useNavigate();
  const { theme } = useSelector((state: RootState) => state.theme);
  const createNoteMutation = useCreateNote();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(noteSchema),
    defaultValues: {
      title: '',
      content: '',
      category: '',
      tags: '',
      status: '',
      isPinned: false,
    },
  });

  const onSubmit = (data: CreateNoteType) => {
    createNoteMutation.mutate(data, {
      onSuccess: (data) => {
        toast.success(data.message || 'Note created successfully');
        navigate(`/notes/${data.note._id}`);
      },
      onError: (error: Error) => {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(
          axiosError.response?.data?.message ||
            error.message ||
            'Failed to create note',
        );
      },
    });
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center p-6">
      <div className="w-full max-w-[650px] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="mb-6">
          <h2 className="mb-1 text-xl font-semibold text-[var(--text)]">
            Create New Note
          </h2>
          <p className="text-sm text-[var(--text-muted)]">
            Write your idea, task or reminder
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--text)]">
              Title
            </label>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  placeholder="Enter title"
                  disabled={createNoteMutation.isPending}
                  className={inputClass}
                />
              )}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-[var(--danger)]">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm text-[var(--text)]">
              Content
            </label>
            <Controller
              name="content"
              control={control}
              render={({ field }) => (
                <MDEditor
                  value={field.value}
                  onChange={(value) => field.onChange(value ?? '')}
                  preview="edit"
                  height={400}
                  data-color-mode={theme}
                  textareaProps={{
                    placeholder: 'Write your note in Markdown...',
                    disabled: createNoteMutation.isPending,
                  }}
                />
              )}
            />
            {errors.content && (
              <p className="mt-1 text-sm text-[var(--danger)]">
                {errors.content.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm text-[var(--text)]">
              Category
            </label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  disabled={createNoteMutation.isPending}
                  className={inputClass}>
                  <option value="">Select category</option>
                  <option value="work">Work</option>
                  <option value="personal">Personal</option>
                </select>
              )}
            />
            {errors.category && (
              <p className="mt-1 text-sm text-[var(--danger)]">
                {errors.category.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm text-[var(--text)]">Tags</label>
            <Controller
              name="tags"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  placeholder="react, frontend, idea"
                  disabled={createNoteMutation.isPending}
                  className={inputClass}
                />
              )}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-[var(--text)]">
              Status
            </label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  disabled={createNoteMutation.isPending}
                  className={inputClass}>
                  <option value="">Select status</option>
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              )}
            />
            {errors.status && (
              <p className="mt-1 text-sm text-[var(--danger)]">
                {errors.status.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Controller
              name="isPinned"
              control={control}
              render={({ field }) => (
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={field.onChange}
                  disabled={createNoteMutation.isPending}
                  className="h-4 w-4"
                />
              )}
            />
            <label className="text-sm text-[var(--text)]">Pinned</label>
          </div>

          <button
            type="submit"
            disabled={createNoteMutation.isPending}
            className="w-full rounded bg-[var(--primary)] py-3 text-white hover:bg-[var(--primary-hover)] disabled:opacity-50">
            {createNoteMutation.isPending ? 'Loading...' : 'Create Note'}
          </button>
        </form>
      </div>
    </div>
  );
}
