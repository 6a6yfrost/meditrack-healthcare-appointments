import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { api } from '../../services/api';

export function AdminDashboard() {
  const [stats, setStats] = useState<{ users: number; doctors: number; appointments: number; pending: number } | null>(null);

  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data)).catch(() => setStats({ users: 0, doctors: 0, appointments: 0, pending: 0 }));
  }, []);

  return (
    <DashboardLayout>
      <div className="navy-grid mb-7 rounded-2xl bg-primary-900 p-6 text-white">
        <p className="text-pink-300 text-sm font-semibold">Operations center</p>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold">Platform overview</h1>
        <p className="mt-2 text-primary-100">Monitor users, providers, and appointment activity.</p>
      </div>
      {!stats ? <Spinner /> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-t-4 border-t-primary-700"><p className="text-sm text-slate-500">Registered users</p><p className="mt-1 text-3xl font-bold text-primary-900">{stats.users}</p></Card>
          <Card className="border-t-4 border-t-pink-400"><p className="text-sm text-slate-500">Doctors</p><p className="mt-1 text-3xl font-bold text-pink-600">{stats.doctors}</p></Card>
          <Card className="border-t-4 border-t-sky-500"><p className="text-sm text-slate-500">Appointments</p><p className="mt-1 text-3xl font-bold text-sky-700">{stats.appointments}</p></Card>
          <Card className="border-t-4 border-t-amber-400"><p className="text-sm text-slate-500">Awaiting review</p><p className="mt-1 text-3xl font-bold text-amber-600">{stats.pending}</p></Card>
        </div>
      )}
    </DashboardLayout>
  );
}