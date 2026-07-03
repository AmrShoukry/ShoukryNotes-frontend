import { useQuery } from '@tanstack/react-query';
import { getNoteById } from '../services/note';

const useGetNote = (id: string) => {
  const query = useQuery({
    queryKey: ['notes', id],
    queryFn: () => getNoteById(id),
  });

  return query;
};

export default useGetNote;

