import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { doctorsService } from '../../services/doctors.service';
import type { Doctor } from '../../types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function DoctorProfile() {
  const { id } = useParams();
  const [doc, setDoc] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    doctorsService.get(id).then(setDoc).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PublicLayout><Spinner /></PublicLayout>;
  if (!doc) return <PublicLayout><div className="p-12 text-center">Not found</div></PublicLayout>;

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl p-8 border border-slate-200">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-3xl font-bold">
              {doc.user?.fullName?.[0] ?? 'D'}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{doc.user?.fullName}</h1>
              <p className="text-primary-600">{doc.specialty?.name}</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <p className="text-sm text-slate-600">🎓 {doc.qualifications}</p>
            <p className="text-sm text-slate-600">👩‍⚕️ {doc.experience} years experience</p>
            <p className="text-sm text-slate-600">💵 ${doc.consultationFee} per visit</p>
          </div>
          <p className="text-slate-700 leading-relaxed">{doc.biography ?? 'No biography available.'}</p>
          {doc.availabilities && doc.availabilities.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Weekly availability (UTC)</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                {doc.availabilities.map((a) => (
                  <li key={a.id}>{DAYS[a.dayOfWeek]}: {a.startTime} – {a.endTime} ({a.appointmentDuration} min)</li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6">
            <Link to={`/patient/book/${doc.id}`}><Button>Book Appointment</Button></Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}