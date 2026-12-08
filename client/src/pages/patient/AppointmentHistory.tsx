import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { AppointmentCard } from '../../components/appointments/AppointmentCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { Spinner } from '../../components/ui/Spinner';
import { appointmentsService } from '../../services/appointments.service';
import { Button } from '../../components/ui/Button';
import type { Appointment } from '../../types';

export function AppointmentHistory() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setAppointments(await appointmentsService.mine());
    } catch {
      setError('Unable to load your appointment history. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { void load(); }, []);

  const past = appointments.filter((a) => ['COMPLETED', 'CANCELLED', 'REJECTED'].includes(a.status));

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Appointment History</h1>
      {loading ? <Spinner /> : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
          <p>{error}</p>
          <Button className="mt-3" onClick={() => void load()}>Retry</Button>
        </div>
      ) : past.length === 0 ? (
        <EmptyState title="No past appointments" />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {past.map((a) => <AppointmentCard key={a.id} appointment={a} viewerRole="PATIENT" />)}
        </div>
      )}
    </DashboardLayout>
  );
}