import { useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import toast from 'react-hot-toast';

import { useDeleteProfileImage } from '../hooks/useDeleteProfileImage';
import { useUpdateProfileImage } from '../hooks/useUpdateProfileImage';
import useMe from '../hooks/useMe';
import { QueryBoundary } from '../components/QueryBoundary';
import ConfirmDialog from '../components/ConfirmDialog';

export default function Profile() {
  const [showDelete, setShowDelete] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const meQuery = useMe(true);
  const deleteMutation = useDeleteProfileImage();
  const uploadMutation = useUpdateProfileImage();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    uploadMutation.mutate(formData, {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ['me'] });
        toast.success(data.message || 'Image updated');
        if (fileInputRef.current) fileInputRef.current.value = '';
      },
      onError: (error: Error) => {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(
          axiosError.response?.data?.message || error.message || 'Upload failed',
        );
        if (fileInputRef.current) fileInputRef.current.value = '';
      },
    });
  };

  const handleDelete = () => {
    deleteMutation.mutate(undefined, {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ['me'] });
        toast.success(data.message || 'Image deleted');
        setShowDelete(false);
      },
      onError: (error: Error) => {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(
          axiosError.response?.data?.message ||
            error.message ||
            'Failed to delete image',
        );
      },
    });
  };

  return (
    <div className="flex justify-center p-6">
      <QueryBoundary
        isPending={meQuery.isPending}
        refetch={meQuery.refetch}
        error={meQuery.error}>
        <div className="w-full max-w-[650px] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-xl font-semibold text-[var(--text)]">
            My Profile
          </h2>
          <p className="text-sm text-[var(--text-muted)]">
            Manage your profile picture
          </p>

          <div className="my-6 flex justify-center">
            <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg)]">
              {meQuery.data?.user.profileImage ? (
                <img
                  src={meQuery.data.user.profileImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-3xl text-[var(--text-muted)]">U</span>
              )}
              {uploadMutation.isPending && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-sm text-white">
                  Uploading...
                </div>
              )}
            </div>
          </div>

          <div className="mb-6 flex flex-wrap justify-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={uploadMutation.isPending}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadMutation.isPending}
              className="rounded border border-[var(--border)] px-4 py-2 text-sm text-[var(--text)] hover:bg-[var(--border)] disabled:opacity-50">
              {uploadMutation.isPending ? 'Uploading...' : 'Upload'}
            </button>

            <button
              type="button"
              onClick={() => setShowDelete(true)}
              disabled={uploadMutation.isPending}
              className="rounded border border-[var(--danger)] px-4 py-2 text-sm text-[var(--danger)] hover:bg-red-50 dark:hover:bg-red-950 disabled:opacity-50">
              Delete Image
            </button>
          </div>

          <div className="overflow-hidden rounded border border-[var(--border)]">
            <div className="flex border-b border-[var(--border)]">
              <span className="w-32 shrink-0 bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-muted)]">
                Name
              </span>
              <span className="px-4 py-3 text-[var(--text)]">
                {meQuery?.data?.user.name}
              </span>
            </div>
            <div className="flex">
              <span className="w-32 shrink-0 bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-muted)]">
                Email
              </span>
              <span className="px-4 py-3 text-[var(--text)]">
                {meQuery?.data?.user.email}
              </span>
            </div>
          </div>
        </div>
      </QueryBoundary>

      <ConfirmDialog
        open={showDelete}
        title="Delete profile image"
        description="Are you sure you want to delete your profile image?"
        loading={deleteMutation.isPending}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  );
}
