import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { BookingForm } from '../../components/appointments/BookingForm';
import { Card } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { doctorsService } from '../../services/doctors.service';
import type { Doctor } from '../../types';

export function BookAppointment() {
  const { doctorId } = useParams();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!doctorId) return;
    doctorsService.get(doctorId).then(setDoctor).finally(() => setLoading(false));
  }, [doctorId]);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Book Appointment</h1>
      {loading ? <Spinner /> : !doctor ? <p>Not found</p> : (
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <h2 className="font-semibold">{doctor.user?.fullName}</h2>
            <p className="text-sm text-primary-600">{doctor.specialty?.name}</p>
            <p className="text-sm text-slate-600 mt-2">${doctor.consultationFee} per visit</p>
          </Card>
          <Card className="lg:col-span-2">
            <BookingForm doctorId={doctor.id} />
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}