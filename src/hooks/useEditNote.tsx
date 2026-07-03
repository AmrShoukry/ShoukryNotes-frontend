import { useMutation } from '@tanstack/react-query';
import { updateNote } from '../services/note';

export const useEditNote = () => {
  return useMutation({
    mutationFn: updateNote,
  });
};

