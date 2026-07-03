export type GetNotesParams = {
  page: number;
  limit: number;
  search?: string;
  sort?: string;
  order?: 'asc' | 'desc';
  status?: string;
  category?: string;
};

export type CreateNoteType = {
  title: string;
  content: string;
  category: string;
  status: string;
  tags: string;
  isPinned: boolean;
};

export type NoteType = CreateNoteType & {
  _id: string;
  createdAt: string;
  updatedAt: string;
};

