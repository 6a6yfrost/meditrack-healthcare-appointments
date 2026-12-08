import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { AppointmentCard } from '../../components/appointments/AppointmentCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { Spinner } from '../../components/ui/Spinner';
import { appointmentsService } from '../../services/appointments.service';
import { Toast } from '../../components/ui/Toast';
import { Button } from '../../components/ui/Button';
import type { Appointment } from '../../types';

export function MyAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setAppointments(await appointmentsService.mine());
    } catch {
      setError('Unable to load your appointments. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { void load(); }, []);

  const cancel = async (id: string) => {
    if (!confirm('Cancel this appointment?')) return;
    try {
      await appointmentsService.cancel(id);
      setToast('Appointment cancelled');
      load();
    } catch (e: any) {
      setToast(e?.response?.data?.message ?? 'Error');
    }
  };

  const upcoming = appointments.filter((a) =>
    new Date(a.startTime) > new Date() && ['PENDING', 'CONFIRMED'].includes(a.status),
  );

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">My Appointments</h1>
      {loading ? <Spinner /> : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
          <p>{error}</p>
          <Button className="mt-3" onClick={() => void load()}>Retry</Button>
        </div>
      ) : upcoming.length === 0 ? (
        <EmptyState title="No upcoming appointments" description="Book one from the doctors page." />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {upcoming.map((a) => <AppointmentCard key={a.id} appointment={a} onCancel={cancel} viewerRole="PATIENT" />)}
        </div>
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}