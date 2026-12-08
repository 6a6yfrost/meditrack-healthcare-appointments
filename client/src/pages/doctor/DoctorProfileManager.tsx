import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { doctorsService } from '../../services/doctors.service';
import { specialtiesService } from '../../services/specialties.service';
import { authService } from '../../services/auth.service';
import type { Doctor, Specialty } from '../../types';

const initialForm = { specialtyId: '', qualifications: '', experience: 0, consultationFee: 0, biography: '' };

export function DoctorProfileManager() {
  const { refreshUser } = useAuth();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [identity, setIdentity] = useState({ fullName: '', email: '' });
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [profile, availableSpecialties] = await Promise.all([
        authService.profile(),
        specialtiesService.list(),
      ]);
      setIdentity({ fullName: profile.fullName, email: profile.email });
      setSpecialties(availableSpecialties);
      setDoctor(profile.doctor ?? null);
      if (profile.doctor) {
        setForm({
          specialtyId: profile.doctor.specialtyId,
          qualifications: profile.doctor.qualifications,
          experience: profile.doctor.experience,
          consultationFee: profile.doctor.consultationFee,
          biography: profile.doctor.biography ?? '',
        });
      } else {
        setForm({ ...initialForm, specialtyId: availableSpecialties[0]?.id ?? '' });
      }
    } catch {
      setError('Unable to load your profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.patch('/users/me', identity);
      await refreshUser();
      const updated = doctor
        ? await doctorsService.updateMine(form)
        : await doctorsService.createMine(form);
      setDoctor(updated);
      setToast('Professional profile saved');
    } catch (saveError: any) {
      setToast(saveError?.response?.data?.message ?? 'Unable to save profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="mb-6 text-2xl font-bold">My Profile</h1>
      {loading ? <p className="text-slate-500">Loading your profile…</p> : error ? (
        <div className="max-w-2xl rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
          <p>{error}</p>
          <Button className="mt-3" onClick={() => void load()}>Retry</Button>
        </div>
      ) : specialties.length === 0 ? (
        <Card className="max-w-2xl">
          <p className="text-slate-700">A specialty must be available before you can complete your doctor profile.</p>
        </Card>
      ) : (
        <Card className="max-w-2xl">
          <form onSubmit={save} className="space-y-1">
            <h2 className="mb-3 text-lg font-semibold">Account information</h2>
            <Input label="Full name" value={identity.fullName} onChange={(e) => setIdentity({ ...identity, fullName: e.target.value })} required />
            <Input label="Email" type="email" value={identity.email} onChange={(e) => setIdentity({ ...identity, email: e.target.value })} required />

            <h2 className="mb-3 pt-4 text-lg font-semibold">Professional information</h2>
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium">Specialty</label>
              <select
                value={form.specialtyId}
                onChange={(e) => setForm({ ...form, specialtyId: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
                required
              >
                {specialties.map((specialty) => (
                  <option key={specialty.id} value={specialty.id}>{specialty.name}</option>
                ))}
              </select>
            </div>
            <Input label="Qualifications" value={form.qualifications} onChange={(e) => setForm({ ...form, qualifications: e.target.value })} required />
            <Input label="Years of experience" type="number" min={0} value={form.experience} onChange={(e) => setForm({ ...form, experience: Number(e.target.value) })} />
            <Input label="Consultation fee ($)" type="number" min={0} step="0.01" value={form.consultationFee} onChange={(e) => setForm({ ...form, consultationFee: Number(e.target.value) })} />
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium">Professional biography</label>
              <textarea
                rows={4}
                value={form.biography}
                onChange={(e) => setForm({ ...form, biography: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</Button>
          </form>
        </Card>
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}
