import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/Badge';
import { Spinner } from '../../components/ui/Spinner';
import { api } from '../../services/api';

interface A {
  id: string; startTime: string; status: string;
  patient: { fullName: string; email: string };
  doctor: { user: { fullName: string } };
}

export function ManageAppointments() {
  const [items, setItems] = useState<A[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/appointments').then((r) => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">All Appointments</h1>
      {loading ? <Spinner /> : (
        <div className="space-y-2">
          {items.map((a) => (
            <Card key={a.id} className="flex justify-between items-center">
              <div>
                <p className="font-semibold">{a.patient.fullName} → {a.doctor.user.fullName}</p>
                <p className="text-sm text-slate-500">{new Date(a.startTime).toLocaleString()}</p>
              </div>
              <StatusBadge status={a.status as any} />
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}