import api from '../lib/axios';
import type { CreateNoteType, GetNotesParams, NoteType } from '../types/note';
import { cleanObject } from '../utils/helper';

export async function createNote(note: CreateNoteType) {
  const { data } = await api.post('/notes', note);
  return data;
}

export async function getNotes(params: GetNotesParams) {
  const { data } = await api.get('/notes', { params: cleanObject(params) });
  return data;
}

export async function getNoteById(id: string) {
  const { data } = await api.get(`/notes/${id}`);
  return data;
}

export async function updateNote(note: NoteType) {
  const { data } = await api.put(`/notes/${note._id}`, note);
  return data;
}

export async function deleteNote(id: string) {
  const { data } = await api.delete(`/notes/${id}`);
  return data;
}

