import * as yup from 'yup';

export const noteSchema = yup.object({
  title: yup.string().required('Title is required'),
  content: yup.string().required('Content is required'),
  category: yup.string().required('Category is required'),
  tags: yup.string().default(''),
  isPinned: yup.boolean().default(false),
  status: yup.string().required('Status is required'),
});

export type NoteFormData = yup.InferType<typeof noteSchema>;

