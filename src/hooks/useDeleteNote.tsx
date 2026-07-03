import { useMutation } from '@tanstack/react-query';
import { deleteNote } from '../services/note';

export const useDeleteNote = () => {
  return useMutation({
    mutationFn: deleteNote,
  });
};

