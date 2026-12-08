import { Link } from 'react-router-dom';
import type { Doctor } from '../../types';
import { Card } from '../ui/Card';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const fullName = doctor.user?.fullName || 'Doctor';
  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'D';
  const availability = (doctor.availabilities ?? []).filter((item) => item.isActive);
  const feeAvailable = Number.isFinite(doctor.consultationFee) && doctor.consultationFee > 0;

  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center gap-4 bg-gradient-to-r from-primary-50 via-white to-violet-50 p-5">
        <div
          role="img"
          aria-label={`${fullName} profile placeholder`}
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-violet-600 text-lg font-bold text-white shadow-md ring-4 ring-white"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold text-slate-900">{fullName}</h3>
          <p className="mt-1 inline-flex rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-800">
            {doctor.specialty?.name ?? 'General'}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Qualifications</p>
          <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-slate-700">
            {doctor.qualifications || 'Qualifications not listed'}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Consultation</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {feeAvailable
                ? new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(doctor.consultationFee)
                : 'Fee not listed'}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Experience</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">{doctor.experience} years</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Availability</p>
          {availability.length > 0 ? (
            <ul className="mt-1 space-y-1 text-sm text-slate-700">
              {availability.slice(0, 2).map((item) => (
                <li key={item.id}>
                  {DAYS[item.dayOfWeek] ?? 'Day'} · {item.startTime}–{item.endTime}
                </li>
              ))}
              {availability.length > 2 && (
                <li className="text-slate-500">and {availability.length - 2} more time slots</li>
              )}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-slate-500">Availability not listed</p>
          )}
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
          <Link
            to={`/doctors/${doctor.id}`}
            className="rounded-lg border border-slate-300 px-3 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:border-primary-300 hover:bg-primary-50 hover:text-primary-800"
          >
            View Profile
          </Link>
          <Link
            to={`/patient/book/${doctor.id}`}
            className="rounded-lg bg-primary-700 px-3 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-primary-800"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </Card>
  );
}