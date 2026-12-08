import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';
import { useAuth } from '../../contexts/AuthContext';
import { getAuthErrorMessage } from '../../services/auth-error';
import { dashboardPathForRole } from '../../utils/dashboard-path';

export function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setErr(null);
    try {
      const user = await login(email, password);
      nav(dashboardPathForRole(user.role));
    } catch (error: unknown) {
      setErr(getAuthErrorMessage(error, 'login'));
    } finally { setLoading(false); }
  };

  return (
    <PublicLayout>
      <div className="auth-grid min-h-[680px] px-4 py-10 md:py-16">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[1.08fr_.92fr] rounded-3xl overflow-hidden shadow-2xl border border-white/70 bg-white">
          <section className="navy-grid hidden lg:flex relative flex-col justify-between p-10 bg-primary-900 text-white">
            <div>
              <p className="text-pink-300 text-sm font-bold uppercase tracking-[0.22em]">MediTrack care</p>
              <h2 className="mt-4 text-4xl font-bold leading-tight">Your health,<br /><span className="text-pink-300">always within reach.</span></h2>
              <p className="mt-5 text-primary-100 max-w-md">Find trusted specialists, compare availability, and manage every appointment in one calm, secure place.</p>
            </div>
            <div className="relative h-64">
              <div className="absolute left-0 bottom-0 w-64 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-pink-300 text-primary-900 flex items-center justify-center font-bold">SM</div>
                  <div><p className="font-semibold">Dr. Sarah Mitchell</p><p className="text-xs text-primary-200">General Medicine</p></div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {['09:00', '11:30', '14:00'].map((time) => <span key={time} className="rounded-md bg-white/10 px-1 py-2 text-xs">{time}</span>)}
                </div>
              </div>
              <div className="absolute right-2 top-10 w-52 rounded-2xl bg-white p-4 text-primary-900 shadow-xl rotate-3">
                <p className="text-xs text-slate-500">Next appointment</p>
                <p className="mt-1 font-bold">Today, 11:30 AM</p>
                <p className="mt-3 text-xs text-pink-600 font-semibold">Confirmed • Waiting room</p>
              </div>
            </div>
          </section>
          <section className="px-6 py-10 md:px-10 md:py-14">
            <p className="text-pink-600 font-bold text-sm uppercase tracking-wider">Welcome back</p>
            <h1 className="mt-2 text-3xl font-bold text-primary-900">Sign in to your account</h1>
            <p className="mt-2 mb-7 text-slate-500">Continue to your personal health dashboard.</p>
            <form onSubmit={submit}>
              <Input label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <div className="mb-5 flex justify-between text-sm">
                <label className="text-slate-600"><input type="checkbox" className="mr-2 accent-pink-500" />Remember me</label>
                <button type="button" className="text-pink-600 font-medium">Forgot password?</button>
              </div>
              <Button type="submit" className="w-full py-3" disabled={loading}>{loading ? 'Signing in…' : 'Sign in securely'}</Button>
              <p className="text-sm text-slate-600 mt-5 text-center">New to MediTrack? <Link to="/register" className="text-pink-600 font-bold">Create an account</Link></p>
            </form>
          </section>
        </div>
        {err && <Toast message={err} type="error" onClose={() => setErr(null)} />}
      </div>
    </PublicLayout>
  );
}