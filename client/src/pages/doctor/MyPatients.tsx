import { useEffect, useMemo, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { appointmentsService } from '../../services/appointments.service';
import type { Appointment } from '../../types';

export function MyPatients() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setAppointments(await appointmentsService.doctorAppointments());
    } catch {
      setError('Unable to load your patient list. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, []);

  const patients = useMemo(() => {
    const summaries = new Map<string, { id: string; fullName: string; email: string; visits: number; lastVisit: string }>();
    for (const appointment of appointments) {
      const patient = appointment.patient;
      if (!patient) continue;
      const previous = summaries.get(patient.id);
      if (previous) {
        previous.visits += 1;
        if (new Date(appointment.startTime) > new Date(previous.lastVisit)) {
          previous.lastVisit = appointment.startTime;
        }
      } else {
        summaries.set(patient.id, {
          id: patient.id,
          fullName: patient.fullName,
          email: patient.email,
          visits: 1,
          lastVisit: appointment.startTime,
        });
      }
    }
    return [...summaries.values()].sort((a, b) => new Date(b.lastVisit).getTime() - new Date(a.lastVisit).getTime());
  }, [appointments]);

  return (
    <DashboardLayout>
      <h1 className="mb-2 text-2xl font-bold">My Patients</h1>
      <p className="mb-6 text-slate-600">Patients with appointments assigned to your practice.</p>
      {loading ? <Spinner /> : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
          <p>{error}</p>
          <Button className="mt-3" onClick={() => void load()}>Retry</Button>
        </div>
      ) : patients.length === 0 ? (
        <EmptyState title="No patients yet" description="Patients will appear here after they book an appointment with you." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {patients.map((patient) => (
            <Card key={patient.id}>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700" aria-hidden="true">
                  {patient.fullName.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-semibold text-slate-900">{patient.fullName}</h2>
                  <p className="truncate text-sm text-slate-500">{patient.email}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-between border-t border-slate-100 pt-3 text-sm">
                <span className="text-slate-500">Appointments</span>
                <span className="font-medium text-slate-800">{patient.visits}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="text-slate-500">Most recent</span>
                <span className="font-medium text-slate-800">{new Date(patient.lastVisit).toLocaleDateString()}</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
