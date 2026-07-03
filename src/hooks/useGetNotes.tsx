import { useQuery } from '@tanstack/react-query';
import { getNotes } from '../services/note';
import type { GetNotesParams } from '../types/note';

const useGetNotes = ({
  page,
  limit,
  sort,
  order,
  search,
  status,
  category,
}: GetNotesParams) => {
  const query = useQuery({
    queryKey: ['notes', page, limit, sort, order, search, status, category],
    queryFn: () =>
      getNotes({ page, limit, sort, order, search, status, category }),
  });

  return query;
};

export default useGetNotes;

