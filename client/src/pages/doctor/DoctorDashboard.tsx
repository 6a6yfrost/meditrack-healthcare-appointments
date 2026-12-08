import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { AppointmentCard } from '../../components/appointments/AppointmentCard';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { appointmentsService } from '../../services/appointments.service';
import { Toast } from '../../components/ui/Toast';
import type { Appointment, AppointmentStatus } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/auth.service';
import type { Doctor } from '../../types';

export function DoctorDashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState<Appointment[]>([]);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [appointments, profile] = await Promise.all([
        appointmentsService.doctorAppointments(),
        authService.profile(),
      ]);
      setItems(appointments);
      setDoctor(profile.doctor ?? null);
    } catch {
      setError('Unable to load dashboard information. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { void load(); }, []);

  const update = async (id: string, status: AppointmentStatus) => {
    try {
      await appointmentsService.updateStatus(id, status);
      setToast(`Appointment ${status.toLowerCase()}`);
      await load();
    } catch (e: any) { setToast(e?.response?.data?.message ?? 'Error'); }
  };

  const pending = items.filter((a) => a.status === 'PENDING');
  const today = new Date();
  const todayAppointments = items
    .filter((appointment) => {
      const start = new Date(appointment.startTime);
      return Number.isFinite(start.getTime())
        && start.getFullYear() === today.getFullYear()
        && start.getMonth() === today.getMonth()
        && start.getDate() === today.getDate();
    })
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  const todayAppointmentIds = new Set(todayAppointments.map((appointment) => appointment.id));
  const otherPending = pending.filter((appointment) => !todayAppointmentIds.has(appointment.id));
  const upcoming = items.filter((appointment) =>
    new Date(appointment.startTime) > today && ['PENDING', 'CONFIRMED'].includes(appointment.status),
  );
  const completed = items.filter((appointment) => appointment.status === 'COMPLETED');

  return (
    <DashboardLayout>
      <div className="navy-grid mb-7 rounded-2xl bg-primary-900 p-6 md:p-7 text-white">
        <p className="text-pink-300 text-sm font-semibold">Clinical workspace</p>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold">Welcome, {user?.fullName}</h1>
        <p className="mt-2 text-primary-100">
          {doctor?.specialty?.name
            ? `${doctor.specialty.name} practice · Review requests and keep patient care moving.`
            : 'Review your schedule and complete your professional profile to get started.'}
        </p>
      </div>
      <div className="grid gap-4 mb-8 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-l-4 border-l-primary-700"><p className="text-sm text-slate-500">Total appointments</p><p className="mt-1 text-3xl font-bold text-primary-900">{items.length}</p></Card>
        <Card className="border-l-4 border-l-blue-500"><p className="text-sm text-slate-500">Today's appointments</p><p className="mt-1 text-3xl font-bold text-blue-700">{todayAppointments.length}</p></Card>
        <Card className="border-l-4 border-l-pink-400"><p className="text-sm text-slate-500">Upcoming</p><p className="mt-1 text-3xl font-bold text-pink-600">{upcoming.length}</p></Card>
        <Card className="border-l-4 border-l-emerald-500"><p className="text-sm text-slate-500">Completed</p><p className="mt-1 text-3xl font-bold text-emerald-600">{completed.length}</p></Card>
      </div>
      <section className="mb-8 grid gap-4 lg:grid-cols-[1.1fr_1.9fr]">
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Professional profile</h2>
              {doctor ? (
                <>
                  <p className="mt-2 font-medium text-blue-700">{doctor.specialty?.name ?? 'Specialty not set'}</p>
                  <p className="mt-1 text-sm text-slate-600">{doctor.qualifications}</p>
                  <p className="mt-2 text-sm text-slate-500">{doctor.experience} years of experience</p>
                </>
              ) : (
                <p className="mt-2 text-sm text-slate-600">Complete your profile to add your specialty and professional information.</p>
              )}
            </div>
            <Link to="/doctor/profile" className="shrink-0 text-sm font-semibold text-blue-700 hover:text-blue-800">
              {doctor ? 'Edit profile' : 'Set up profile'}
            </Link>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Quick actions</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'My Appointments', to: '/doctor/appointments' },
              { label: 'My Patients', to: '/doctor/patients' },
              { label: 'Manage Availability', to: '/doctor/availability' },
            ].map((action) => (
              <Link key={action.to} to={action.to} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">
                {action.label}
              </Link>
            ))}
          </div>
        </Card>
      </section>
      <h2 className="mb-3 text-lg font-semibold">Today's appointments</h2>
      {loading ? <Spinner /> : error ? (
        <div className="mb-8 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
          <p>{error}</p>
          <Button className="mt-3" onClick={() => void load()}>Retry</Button>
        </div>
      ) : todayAppointments.length === 0 ? (
        <p className="mb-8 rounded-xl border border-slate-200 bg-white p-5 text-slate-600">
          No appointments scheduled for today.
        </p>
      ) : (
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          {todayAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              viewerRole="DOCTOR"
              onStatus={update}
            />
          ))}
        </div>
      )}
      <h2 className="text-lg font-semibold mb-3">Pending requests</h2>
      {loading ? null : error ? null : otherPending.length === 0 ? <p className="text-slate-500 mb-6">No other pending requests.</p> : (
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {otherPending.map((a) => <AppointmentCard key={a.id} appointment={a} viewerRole="DOCTOR" onStatus={update} />)}
        </div>
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}