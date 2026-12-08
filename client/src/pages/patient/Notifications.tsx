import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { notificationsService } from '../../services/notifications.service';
import type { Notification } from '../../types';

export function Notifications() {
  const [items, setItems] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    notificationsService.list().then(setItems).finally(() => setLoading(false));
  }, []);

  const markRead = async (id: string) => {
    await notificationsService.markRead(id);
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      {loading ? <Spinner /> : items.length === 0 ? <EmptyState title="No notifications yet" /> : (
        <div className="space-y-3">
          {items.map((n) => (
            <Card key={n.id} className={n.isRead ? 'opacity-70' : ''}>
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">{n.title}</p>
                  <p className="text-sm text-slate-600">{n.message}</p>
                </div>
                {!n.isRead && <button onClick={() => markRead(n.id)} className="text-xs text-primary-600">Mark read</button>}
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}