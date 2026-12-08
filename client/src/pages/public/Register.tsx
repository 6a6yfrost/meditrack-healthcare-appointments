import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';
import { useAuth } from '../../contexts/AuthContext';
import { getAuthErrorMessage } from '../../services/auth-error';
import { dashboardPathForRole } from '../../utils/dashboard-path';

export function Register() {
  const { register } = useAuth();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'DOCTOR' ? 'DOCTOR' : 'PATIENT';
  const [form, setForm] = useState<{ fullName: string; email: string; password: string; role: 'PATIENT' | 'DOCTOR' }>(
    { fullName: '', email: '', password: '', role: initialRole },
  );
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const roles: Array<'PATIENT' | 'DOCTOR'> = ['PATIENT', 'DOCTOR'];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setErr(null);
    try {
      const user = await register(form);
      nav(dashboardPathForRole(user.role));
    } catch (error: unknown) {
      setErr(getAuthErrorMessage(error, 'register'));
    } finally { setLoading(false); }
  };

  return (
    <PublicLayout>
      <div className="auth-grid min-h-[680px] px-4 py-10 md:py-16">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[.92fr_1.08fr] rounded-3xl overflow-hidden shadow-2xl border border-white/70 bg-white">
          <section className="navy-grid hidden lg:flex flex-col justify-between p-10 bg-primary-900 text-white">
            <div>
              <p className="text-pink-300 text-sm font-bold uppercase tracking-[0.22em]">Join MediTrack</p>
              <h2 className="mt-4 text-4xl font-bold leading-tight">Better care starts<br /><span className="text-pink-300">with a connection.</span></h2>
            </div>
            <div className="space-y-3">
              {[
                ['01', 'Create your private profile'],
                ['02', 'Choose the right specialist'],
                ['03', 'Manage care from anywhere'],
              ].map(([number, label]) => (
                <div key={number} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <span className="w-9 h-9 rounded-full bg-pink-300 text-primary-900 flex items-center justify-center text-xs font-bold">{number}</span>
                  <span className="font-medium">{label}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="px-6 py-10 md:px-10">
            <p className="text-pink-600 font-bold text-sm uppercase tracking-wider">Get started</p>
            <h1 className="mt-2 text-3xl font-bold text-primary-900">Create your account</h1>
            <p className="mt-2 mb-6 text-slate-500">Set up a patient or doctor profile in minutes.</p>
            <form onSubmit={submit}>
              <Input label="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
              <Input label="Email address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <Input label="Password (minimum 8 characters)" type="password" minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              <div className="mb-5">
                <label className="block text-sm font-medium text-slate-700 mb-2">I am registering as</label>
                <div className="grid grid-cols-2 gap-3">
                  {roles.map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setForm({ ...form, role })}
                      className={`rounded-xl border px-3 py-3 text-sm font-bold transition ${form.role === role ? 'border-pink-400 bg-pink-50 text-primary-900 ring-2 ring-pink-100' : 'border-slate-200 text-slate-600 hover:border-primary-300'}`}
                    >
                      <span className="block text-lg">{role === 'PATIENT' ? '♡' : '✚'}</span>{role === 'PATIENT' ? 'Patient' : 'Doctor'}
                    </button>
                  ))}
                </div>
              </div>
              <Button type="submit" className="w-full py-3" disabled={loading}>{loading ? 'Creating account…' : 'Create my account'}</Button>
              <p className="text-sm text-slate-600 mt-5 text-center">Already registered? <Link to="/login" className="text-pink-600 font-bold">Sign in</Link></p>
            </form>
          </section>
        </div>
        {err && <Toast message={err} type="error" onClose={() => setErr(null)} />}
      </div>
    </PublicLayout>
  );
}