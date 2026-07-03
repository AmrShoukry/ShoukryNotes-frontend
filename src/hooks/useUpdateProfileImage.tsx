import { useMutation } from '@tanstack/react-query';
import { updateProfileImage } from '../services/user';

export const useUpdateProfileImage = () => {
  return useMutation({
    mutationFn: updateProfileImage,
  });
};

