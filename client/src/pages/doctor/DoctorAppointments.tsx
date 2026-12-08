import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { AppointmentCard } from '../../components/appointments/AppointmentCard';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';
import { appointmentsService } from '../../services/appointments.service';
import type { Appointment, AppointmentStatus } from '../../types';

export function DoctorAppointments() {
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setItems(await appointmentsService.doctorAppointments());
    } catch {
      setError('Unable to load appointments. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { void load(); }, []);

  const update = async (id: string, status: AppointmentStatus) => {
    try {
      await appointmentsService.updateStatus(id, status);
      setToast('Updated');
      load();
    } catch (e: any) { setToast(e?.response?.data?.message ?? 'Error'); }
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">All Appointments</h1>
      {loading ? <Spinner /> : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
          <p>{error}</p>
          <Button className="mt-3" onClick={() => void load()}>Retry</Button>
        </div>
      ) : items.length === 0 ? <EmptyState title="No appointments yet" description="Patient bookings will appear here." /> : (
        <div className="grid md:grid-cols-2 gap-4">
          {items.map((a) => <AppointmentCard key={a.id} appointment={a} viewerRole="DOCTOR" onStatus={update} />)}
        </div>
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}