import type { Doctor } from '../../types';
import { DoctorCard } from './DoctorCard';

export function DoctorList({ doctors }: { doctors: Doctor[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {doctors.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} />
      ))}
    </div>
  );
}