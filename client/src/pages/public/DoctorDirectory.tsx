import { useEffect, useState } from 'react';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { DoctorCard } from '../../components/doctors/DoctorCard';
import { DoctorFilters } from '../../components/doctors/DoctorFilters';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { doctorsService } from '../../services/doctors.service';
import type { Doctor } from '../../types';

export function DoctorDirectory() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [specialtyId, setSpecialtyId] = useState('');

  useEffect(() => {
    setLoading(true);
    doctorsService.list({ specialtyId: specialtyId || undefined })
      .then(setDoctors)
      .finally(() => setLoading(false));
  }, [specialtyId]);

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Find a Doctor</h1>
        <DoctorFilters specialtyId={specialtyId} onSpecialty={setSpecialtyId} />
        {loading ? <Spinner /> : doctors.length === 0 ? (
          <EmptyState title="No doctors found. Try another specialty." />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}