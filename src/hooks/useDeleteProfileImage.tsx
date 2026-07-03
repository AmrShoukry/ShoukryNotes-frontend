import { useMutation } from '@tanstack/react-query';
import { deleteProfileImage } from '../services/user';

export const useDeleteProfileImage = () => {
  return useMutation({
    mutationFn: deleteProfileImage,
  });
};

