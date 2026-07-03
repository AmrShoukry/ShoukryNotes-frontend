import { useMutation } from '@tanstack/react-query';
import { createNote } from '../services/note';

export const useCreateNote = () => {
  return useMutation({
    mutationFn: createNote,
  });
};

