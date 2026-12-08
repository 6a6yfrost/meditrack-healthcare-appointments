import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { api } from '../../services/api';

interface U { id: string; fullName: string; email: string; role: string; }

export function ManagePatients() {
  const [users, setUsers] = useState<U[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/users').then((r) => setUsers(r.data.filter((u: U) => u.role === 'PATIENT'))).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Patients</h1>
      {loading ? <Spinner /> : (
        <div className="space-y-2">
          {users.map((u) => (
            <Card key={u.id} className="flex justify-between">
              <span className="font-medium">{u.fullName}</span>
              <span className="text-slate-500">{u.email}</span>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}