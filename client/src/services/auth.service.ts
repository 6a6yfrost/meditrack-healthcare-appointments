import { api } from './api';
import type { User, UserProfile } from '../types';

export const authService = {
  async login(email: string, password: string) {
    const { data } = await api.post<{ user: User; token: string }>('/auth/login', { email, password });
    return data;
  },
  async register(payload: { fullName: string; email: string; password: string; role: 'PATIENT' | 'DOCTOR' }) {
    const { data } = await api.post<{ user: User; token: string }>('/auth/register', payload);
    return data;
  },
  async profile() {
    const { data } = await api.get<UserProfile>('/auth/profile');
    return data;
  },
};