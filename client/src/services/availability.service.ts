import { api } from './api';
import type { Availability } from '../types';

export const availabilityService = {
  async listForDoctor(doctorId: string) {
    const { data } = await api.get<Availability[]>(`/doctors/${doctorId}/availability`);
    return data;
  },
  async create(payload: Omit<Availability, 'id' | 'isActive'>) {
    const { data } = await api.post<Availability>('/availability', payload);
    return data;
  },
  async update(id: string, payload: Partial<Availability>) {
    const { data } = await api.patch<Availability>(`/availability/${id}`, payload);
    return data;
  },
  async remove(id: string) {
    const { data } = await api.delete(`/availability/${id}`);
    return data;
  },
};