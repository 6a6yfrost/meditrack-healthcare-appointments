import { FormEvent, useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { DoctorCard } from '../../components/doctors/DoctorCard';
import { Spinner } from '../../components/ui/Spinner';
import { doctorsService } from '../../services/doctors.service';
import { specialtiesService } from '../../services/specialties.service';
import type { Doctor, Specialty } from '../../types';

export function FindDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [doctorsLoading, setDoctorsLoading] = useState(true);
  const [doctorsError, setDoctorsError] = useState('');
  const [doctorRetry, setDoctorRetry] = useState(0);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [specialtiesLoading, setSpecialtiesLoading] = useState(true);
  const [specialtiesError, setSpecialtiesError] = useState('');
  const [specialtyRetry, setSpecialtyRetry] = useState(0);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [specialtyId, setSpecialtyId] = useState('');
  const [visibleDoctorCount, setVisibleDoctorCount] = useState(6);

  useEffect(() => {
    let active = true;
    setSpecialtiesLoading(true);
    setSpecialtiesError('');
    specialtiesService.list()
      .then((items) => {
        if (active) setSpecialties(items);
      })
      .catch(() => {
        if (active) setSpecialtiesError('We could not load specialties. Please try again.');
      })
      .finally(() => {
        if (active) setSpecialtiesLoading(false);
      });
    return () => { active = false; };
  }, [specialtyRetry]);

  useEffect(() => {
    let active = true;
    setVisibleDoctorCount(6);
    setDoctorsLoading(true);
    setDoctorsError('');
    doctorsService.list({
      q: searchQuery || undefined,
      specialtyId: specialtyId || undefined,
    })
      .then((items) => {
        if (active) setDoctors(items);
      })
      .catch(() => {
        if (active) setDoctorsError('We could not load doctors. Please try again.');
      })
      .finally(() => {
        if (active) setDoctorsLoading(false);
      });
    return () => { active = false; };
  }, [searchQuery, specialtyId, doctorRetry]);

  const searchDoctors = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  return (
    <DashboardLayout>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-600 to-fuchsia-700 px-6 py-8 text-white shadow-lg sm:px-10 sm:py-10">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[36px] border-white/10" />
        <div className="relative max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">Care that fits you</p>
          <h1 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
            Find the Right Doctor for Your Health
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Explore trusted medical professionals and book an appointment with the right specialist for your needs.
          </p>

          <form onSubmit={searchDoctors} className="mt-7 grid gap-3 rounded-2xl bg-white p-3 text-slate-800 shadow-xl sm:grid-cols-[minmax(0,1fr)_minmax(13rem,0.7fr)_auto] sm:items-end">
            <div>
              <label htmlFor="doctor-name-search" className="mb-1 block text-sm font-medium text-slate-700">
                Doctor name
              </label>
              <input
                id="doctor-name-search"
                type="search"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search doctors by name"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label htmlFor="doctor-specialty-filter" className="mb-1 block text-sm font-medium text-slate-700">
                Specialty
              </label>
              <select
                id="doctor-specialty-filter"
                value={specialtyId}
                onChange={(event) => setSpecialtyId(event.target.value)}
                disabled={specialtiesLoading || Boolean(specialtiesError)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:cursor-not-allowed disabled:bg-slate-100"
              >
                <option value="">All Specialties</option>
                {specialties.map((specialty) => (
                  <option key={specialty.id} value={specialty.id}>{specialty.name}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="rounded-lg bg-primary-700 px-6 py-2.5 font-semibold text-white transition hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Search Doctors
            </button>
          </form>
        </div>
      </section>

      <section className="mt-9" aria-labelledby="browse-specialties-heading">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-700">Explore care</p>
            <h2 id="browse-specialties-heading" className="mt-1 text-2xl font-bold text-slate-900">
              Browse Medical Specialties
            </h2>
          </div>
          {specialtiesError && (
            <button
              type="button"
              onClick={() => setSpecialtyRetry((retry) => retry + 1)}
              className="rounded-lg border border-primary-200 bg-white px-4 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
            >
              Retry loading specialties
            </button>
          )}
        </div>
        {specialtiesLoading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600" role="status">
            Loading specialties…
          </div>
        ) : specialtiesError ? (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
            {specialtiesError}
          </p>
        ) : specialties.length === 0 ? (
          <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
            No specialties are available yet.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <button
              type="button"
              onClick={() => setSpecialtyId('')}
              aria-pressed={!specialtyId}
              className={`rounded-xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                !specialtyId
                  ? 'border-primary-300 bg-primary-50 ring-1 ring-primary-200'
                  : 'border-slate-200 bg-white hover:border-primary-200'
              }`}
            >
              <span className="font-semibold text-slate-900">All Specialties</span>
              <span className="mt-1 block text-sm text-slate-600">View doctors across every specialty</span>
            </button>
            {specialties.map((specialty) => (
              <button
                type="button"
                key={specialty.id}
                onClick={() => setSpecialtyId(specialty.id)}
                aria-pressed={specialtyId === specialty.id}
                className={`rounded-xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                  specialtyId === specialty.id
                    ? 'border-primary-300 bg-primary-50 ring-1 ring-primary-200'
                    : 'border-slate-200 bg-white hover:border-primary-200'
                }`}
              >
                <span className="font-semibold text-slate-900">{specialty.name}</span>
                {specialty.description && (
                  <span className="mt-1 line-clamp-2 block text-sm text-slate-600">{specialty.description}</span>
                )}
              </button>
            ))}
          </div>
        )}
      </section>

      <section id="available-doctors" className="mt-10 scroll-mt-6" aria-labelledby="doctors-heading">
        <div className="mb-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-700">Your care team</p>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 id="doctors-heading" className="mt-1 text-2xl font-bold text-slate-900">Available Doctors</h2>
            {!doctorsLoading && !doctorsError && doctors.length > 0 && (
              <p className="text-sm text-slate-500">
                Showing {Math.min(visibleDoctorCount, doctors.length)} of {doctors.length}
              </p>
            )}
          </div>
        </div>
        {doctorsLoading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8">
            <Spinner />
          </div>
        ) : doctorsError ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700" role="alert">
            <p>{doctorsError}</p>
            <button
              type="button"
              onClick={() => setDoctorRetry((retry) => retry + 1)}
              className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
            >
              Retry
            </button>
          </div>
        ) : doctors.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
            <h3 className="text-lg font-semibold text-slate-900">No doctors found</h3>
            <p className="mt-2 text-slate-600">
              Try another name or specialty, or clear your filters to see all available doctors.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {doctors.slice(0, visibleDoctorCount).map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
            {visibleDoctorCount < doctors.length && (
              <div className="mt-7 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleDoctorCount((count) => count + 6)}
                  className="rounded-lg border border-primary-300 bg-white px-6 py-3 font-semibold text-primary-800 transition hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                >
                  Show more doctors
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="how-it-works-heading">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-700">Simple steps</p>
          <h2 id="how-it-works-heading" className="mt-1 text-2xl font-bold text-slate-900">
            How it works
          </h2>
          <p className="mt-2 text-slate-600">
            Finding care is straightforward. Choose a specialist, review their information, and book when you’re ready.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { number: '01', title: 'Find a specialist', detail: 'Search by doctor name or browse specialties to narrow your options.' },
            { number: '02', title: 'Review the profile', detail: 'Check the doctor’s qualifications, consultation fee, and listed availability.' },
            { number: '03', title: 'Book an appointment', detail: 'Choose a doctor and continue to the appointment booking form.' },
          ].map((step) => (
            <div key={step.number} className="rounded-2xl bg-slate-50 p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-800">
                {step.number}
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-primary-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">Ready to find your doctor?</h3>
            <p className="mt-1 text-sm text-slate-600">Browse available doctors and choose the care that suits you.</p>
          </div>
          <a
            href="#available-doctors"
            className="inline-flex shrink-0 justify-center rounded-lg bg-primary-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Browse doctors
          </a>
        </div>
      </section>
    </DashboardLayout>
  );
}