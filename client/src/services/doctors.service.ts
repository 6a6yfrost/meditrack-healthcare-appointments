import { api } from './api';
import type { Doctor } from '../types';

export interface DoctorProfilePayload {
  specialtyId: string;
  qualifications: string;
  experience: number;
  consultationFee: number;
  biography?: string;
}

export const doctorsService = {
  async list(params?: { q?: string; specialtyId?: string }) {
    const { data } = await api.get<Doctor[]>('/doctors', { params });
    return data;
  },
  async get(id: string) {
    const { data } = await api.get<Doctor>(`/doctors/${id}`);
    return data;
  },
  async create(payload: Partial<Doctor> & { userId: string; specialtyId: string }) {
    const { data } = await api.post<Doctor>('/doctors', payload);
    return data;
  },
  async update(id: string, payload: Partial<Doctor>) {
    const { data } = await api.patch<Doctor>(`/doctors/${id}`, payload);
    return data;
  },
  async createMine(payload: DoctorProfilePayload) {
    const { data } = await api.post<Doctor>('/doctors/me', payload);
    return data;
  },
  async updateMine(payload: Partial<DoctorProfilePayload>) {
    const { data } = await api.patch<Doctor>('/doctors/me', payload);
    return data;
  },
  async deactivate(id: string) {
    const { data } = await api.delete(`/doctors/${id}`);
    return data;
  },
};