import { api } from './api';
import type { Notification } from '../types';

export const notificationsService = {
  async list() {
    const { data } = await api.get<Notification[]>('/notifications');
    return data;
  },
  async markRead(id: string) {
    const { data } = await api.patch(`/notifications/${id}/read`);
    return data;
  },
};