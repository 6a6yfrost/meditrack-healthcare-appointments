import type { Appointment } from '../../types';
import { Card } from '../ui/Card';
import { StatusBadge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface Props {
  appointment: Appointment;
  onCancel?: (id: string) => void;
  onStatus?: (id: string, status: Appointment['status']) => void;
  viewerRole?: 'PATIENT' | 'DOCTOR' | 'ADMIN';
}

export function AppointmentCard({ appointment, onCancel, onStatus, viewerRole }: Props) {
  const when = new Date(appointment.startTime);
  const patientName = appointment.patient?.fullName ?? 'Patient';
  const patientInitials = patientName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'P';

  return (
    <Card>
      <div className="flex justify-between items-start">
        <div>
          {viewerRole === 'DOCTOR' ? (
            <div className="mb-3 flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-100 font-semibold text-primary-800"
              >
                {patientInitials}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Patient profile</p>
                <p className="font-semibold text-slate-800">{patientName}</p>
                {appointment.patient?.email && (
                  <a
                    href={`mailto:${appointment.patient.email}`}
                    className="text-sm text-primary-700 hover:underline"
                  >
                    {appointment.patient.email}
                  </a>
                )}
              </div>
            </div>
          ) : (
            <p className="font-semibold text-slate-800">{appointment.doctor?.user?.fullName ?? 'Doctor'}</p>
          )}
          <p className="text-sm text-slate-500">
            {when.toLocaleString()} — {new Date(appointment.endTime).toLocaleTimeString()}
          </p>
          {appointment.reason && <p className="text-sm text-slate-600 mt-1">Reason: {appointment.reason}</p>}
        </div>
        <StatusBadge status={appointment.status} />
      </div>
      <div className="mt-4 flex gap-2">
        {viewerRole === 'PATIENT' && ['PENDING', 'CONFIRMED'].includes(appointment.status) && onCancel && (
          <Button variant="danger" onClick={() => onCancel(appointment.id)}>Cancel</Button>
        )}
        {viewerRole === 'DOCTOR' && appointment.status === 'PENDING' && onStatus && (
          <>
            <Button onClick={() => onStatus(appointment.id, 'CONFIRMED')}>Confirm</Button>
            <Button variant="danger" onClick={() => onStatus(appointment.id, 'REJECTED')}>Reject</Button>
          </>
        )}
        {viewerRole === 'DOCTOR' && appointment.status === 'CONFIRMED' && onStatus && (
          <Button onClick={() => onStatus(appointment.id, 'COMPLETED')}>Mark Completed</Button>
        )}
      </div>
    </Card>
  );
}