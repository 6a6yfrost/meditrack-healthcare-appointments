import { useEffect, useState } from 'react';
import { specialtiesService } from '../../services/specialties.service';
import type { Specialty } from '../../types';

interface Props {
  specialtyId: string;
  onSpecialty: (v: string) => void;
}

export function DoctorFilters({ specialtyId, onSpecialty }: Props) {
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  useEffect(() => {
    specialtiesService.list().then(setSpecialties).catch(() => {});
  }, []);
  return (
    <div className="mb-6 max-w-sm">
      <label htmlFor="doctor-specialty" className="mb-1 block text-sm font-medium text-slate-700">
        Specialty
      </label>
      <select
        id="doctor-specialty"
        value={specialtyId}
        onChange={(e) => onSpecialty(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        <option value="">All specialties</option>
        {specialties.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>
  );
}