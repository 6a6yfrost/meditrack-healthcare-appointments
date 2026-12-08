import type { Appointment } from '../../types';
import { AppointmentCard } from './AppointmentCard';

export function AppointmentList({
  appointments,
  viewerRole,
  onStatus,
}: {
  appointments: Appointment[];
  viewerRole: 'PATIENT' | 'DOCTOR';
  onStatus?: (id: string, status: Appointment['status']) => void;
}) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
          viewerRole={viewerRole}
          onStatus={onStatus}
        />
      ))}
    </div>
  );
}