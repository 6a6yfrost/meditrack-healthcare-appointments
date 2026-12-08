import { api } from './api';
import type { Specialty } from '../types';

export const specialtiesService = {
  async list() {
    const { data } = await api.get<Specialty[]>('/specialties');
    return data;
  },
  async create(payload: { name: string; description?: string }) {
    const { data } = await api.post<Specialty>('/specialties', payload);
    return data;
  },
  async update(id: string, payload: Partial<Specialty>) {
    const { data } = await api.patch<Specialty>(`/specialties/${id}`, payload);
    return data;
  },
  async remove(id: string) {
    const { data } = await api.delete(`/specialties/${id}`);
    return data;
  },
};