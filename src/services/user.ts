import api from '../lib/axios';
import type { CreateUserType, LoginUserType } from '../types/user';

export async function getMe() {
  const { data } = await api.get('/profile/me');
  return data;
}

export async function login({ email, password }: LoginUserType) {
  const { data } = await api.post('/auth/login', {
    email,
    password,
  });

  return data;
}

export async function register({ name, email, password }: CreateUserType) {
  const { data } = await api.post('/auth/register', {
    name,
    email,
    password,
  });

  return data;
}

export async function updateProfileImage(formData: FormData) {
  const { data } = await api.put('/profile/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return data;
}

export async function deleteProfileImage() {
  const { data } = await api.delete('/profile/image');
  return data;
}

