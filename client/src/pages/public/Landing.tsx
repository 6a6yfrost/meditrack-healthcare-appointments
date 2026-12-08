import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { Button } from '../../components/ui/Button';

const portals = [
  {
    role: 'PATIENT',
    title: 'Patient Portal',
    description: 'Find the right care and keep your health appointments organized.',
    features: [
      'Find qualified doctors',
      'Browse medical specialties',
      'Book appointments',
      'Manage upcoming appointments',
      'View appointment history',
    ],
    action: 'Continue as Patient',
    cardClass: 'border-blue-200 bg-white',
    iconClass: 'bg-blue-100 text-blue-700',
    buttonClass: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  {
    role: 'DOCTOR',
    title: 'Doctor Portal',
    description: 'Manage your practice and coordinate patient care in one place.',
    features: [
      'Access your professional dashboard',
      'Manage appointments',
      'View patient bookings',
      'Manage availability',
      'Update professional information',
    ],
    action: 'Continue as Doctor',
    cardClass: 'border-slate-300 bg-slate-50',
    iconClass: 'bg-slate-200 text-slate-700',
    buttonClass: 'bg-slate-800 hover:bg-slate-900 text-white',
  },
];

export function Landing() {
  return (
    <PublicLayout>
      <section className="min-h-[calc(100vh-4rem)] bg-slate-100/80 px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Care connected around you</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
              Your Health, Your Care, All in One Place.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Find trusted care, book appointments, and stay connected with your healthcare team through MediTrack.
            </p>
            <p className="mt-4 text-sm text-slate-600">
              Already have an account? <Link to="/login" className="font-semibold text-blue-700 hover:text-blue-800">Sign in</Link>
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
            {portals.map((portal) => (
              <article key={portal.role} className={`rounded-3xl border p-6 shadow-sm md:p-8 ${portal.cardClass}`}>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold ${portal.iconClass}`} aria-hidden="true">
                  {portal.role === 'PATIENT' ? 'P' : 'D'}
                </div>
                <h2 className="mt-5 text-2xl font-bold text-slate-900">{portal.title}</h2>
                <p className="mt-2 text-slate-600">{portal.description}</p>
                <ul className="mt-5 space-y-3">
                  {portal.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 font-bold text-blue-600" aria-hidden="true">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to={`/register?role=${portal.role}`} className="mt-7 block">
                  <Button className={`w-full py-3 ${portal.buttonClass}`}>{portal.action}</Button>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
