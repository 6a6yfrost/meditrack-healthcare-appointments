import { PublicLayout } from '../../components/layout/PublicLayout';

export function About() {
  return (
    <PublicLayout>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">About MediTrack</h1>
        <p className="text-slate-600 leading-relaxed mb-4">
          MediTrack is a healthcare appointment management platform built to improve access to
          medical services. Patients can discover doctors, review their profile, and book online.
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          The project aligns with <strong>UN Sustainable Development Goal 3</strong> — Good Health
          and Well-being — by making scheduling accessible, reliable, and digital.
        </p>
      </div>
    </PublicLayout>
  );
}