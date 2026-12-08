import { api } from './api';
import type { Appointment, AppointmentStatus } from '../types';

export const appointmentsService = {
  async book(payload: { doctorId: string; startTime: string; reason?: string }) {
    const { data } = await api.post<Appointment>('/appointments', payload);
    return data;
  },
  async mine() {
    const { data } = await api.get<Appointment[]>('/appointments/my-appointments');
    return data;
  },
  async doctorAppointments() {
    const { data } = await api.get<Appointment[]>('/appointments/doctor');
    return data;
  },
  async get(id: string) {
    const { data } = await api.get<Appointment>(`/appointments/${id}`);
    return data;
  },
  async availableSlots(doctorId: string, date: string) {
    const { data } = await api.get<{ startTime: string; endTime: string }[]>(
      `/appointments/available-slots/${doctorId}`,
      { params: { date } },
    );
    return data;
  },
  async cancel(id: string) {
    const { data } = await api.patch(`/appointments/${id}/cancel`);
    return data;
  },
  async updateStatus(id: string, status: AppointmentStatus) {
    const { data } = await api.patch(`/appointments/${id}/status`, { status });
    return data;
  },
};