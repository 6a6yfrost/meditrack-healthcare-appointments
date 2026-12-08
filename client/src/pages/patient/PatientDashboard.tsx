import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { AppointmentCard } from '../../components/appointments/AppointmentCard';
import { Card } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { appointmentsService } from '../../services/appointments.service';
import { useAuth } from '../../contexts/AuthContext';
import type { Appointment } from '../../types';

export function PatientDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  const upcoming = appointments.filter(
    (a) => new Date(a.startTime) > new Date() && ['PENDING', 'CONFIRMED'].includes(a.status),
  );

  return (
    <DashboardLayout>
      <div className="navy-grid mb-7 rounded-2xl bg-primary-900 p-6 md:p-7 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <p className="text-pink-300 text-sm font-semibold">Patient care center</p>
          <h1 className="mt-1 text-2xl md:text-3xl font-bold">Good to see you, {user?.fullName?.split(' ')[0]}</h1>
          <p className="mt-2 text-primary-100">Here is your health journey at a glance.</p>
        </div>
        <Link to="/patient/find-doctors" className="rounded-xl bg-pink-400 px-5 py-3 text-primary-900 font-bold text-center hover:bg-pink-300 transition">Find a doctor</Link>
      </div>
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card className="border-l-4 border-l-primary-700"><p className="text-sm text-slate-500">Total appointments</p><p className="mt-1 text-3xl font-bold text-primary-900">{appointments.length}</p></Card>
        <Card className="border-l-4 border-l-pink-400"><p className="text-sm text-slate-500">Upcoming</p><p className="mt-1 text-3xl font-bold text-pink-600">{upcoming.length}</p></Card>
        <Card className="border-l-4 border-l-emerald-500"><p className="text-sm text-slate-500">Completed visits</p><p className="mt-1 text-3xl font-bold text-emerald-600">{appointments.filter((a) => a.status === 'COMPLETED').length}</p></Card>
      </div>
      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">Quick actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Find a Doctor', detail: 'Browse doctors and specialties', to: '/patient/find-doctors' },
            { label: 'Book an Appointment', detail: 'Choose a doctor and time', to: '/patient/find-doctors' },
            { label: 'My Appointments', detail: 'Review upcoming visits', to: '/patient/appointments' },
            { label: 'Manage My Profile', detail: 'Update your account details', to: '/patient/profile' },
          ].map((action) => (
            <Link key={action.label} to={action.to} className="rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500">
              <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
                <h3 className="font-semibold text-slate-800">{action.label}</h3>
                <p className="mt-1 text-sm text-slate-500">{action.detail}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Upcoming</h2>
        <Link to="/patient/appointments" className="text-primary-600 text-sm">See all →</Link>
      </div>
      {loading ? <Spinner /> : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
          <p>{error}</p>
          <Button className="mt-3" onClick={() => void load()}>Retry</Button>
        </div>
      ) : upcoming.length === 0 ? (
        <Card><p className="text-slate-500">No upcoming appointments. <Link to="/patient/find-doctors" className="text-primary-600">Book one →</Link></p></Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {upcoming.slice(0, 4).map((a) => <AppointmentCard key={a.id} appointment={a} viewerRole="PATIENT" />)}
        </div>
      )}
    </DashboardLayout>
  );
}