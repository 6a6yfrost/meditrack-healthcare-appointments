import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Toast } from '../../components/ui/Toast';
import { availabilityService } from '../../services/availability.service';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import type { Availability, Doctor } from '../../types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const initialForm = { dayOfWeek: 1, startTime: '09:00', endTime: '17:00', appointmentDuration: 30 };

export function AvailabilityManager() {
  const { user } = useAuth();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [items, setItems] = useState<Availability[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const { data: me } = await api.get<{ doctor?: Doctor | null }>('/auth/profile');
      setDoctor(me.doctor ?? null);
      setItems(me.doctor ? await availabilityService.listForDoctor(me.doctor.id) : []);
    } catch {
      setError('Unable to load availability. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, [user?.id]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctor) return;
    try {
      if (editingId) {
        const updated = await availabilityService.update(editingId, form);
        setItems((current) => current.map((item) => item.id === editingId ? updated : item));
        setToast('Availability updated');
      } else {
        const created = await availabilityService.create({ doctorId: doctor.id, ...form });
        setItems((current) => [...current, created]);
        setToast('Availability added');
      }
      setEditingId(null);
      setForm(initialForm);
    } catch (saveError: any) {
      setToast(saveError?.response?.data?.message ?? 'Unable to save availability');
    }
  };

  const edit = (item: Availability) => {
    setEditingId(item.id);
    setForm({
      dayOfWeek: item.dayOfWeek,
      startTime: item.startTime,
      endTime: item.endTime,
      appointmentDuration: item.appointmentDuration,
    });
  };

  const remove = async (id: string) => {
    try {
      await availabilityService.remove(id);
      setItems((current) => current.filter((item) => item.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm(initialForm);
      }
      setToast('Availability removed');
    } catch (removeError: any) {
      setToast(removeError?.response?.data?.message ?? 'Unable to remove availability');
    }
  };

  return (
    <DashboardLayout>
      <h1 className="mb-6 text-2xl font-bold">Availability</h1>
      {loading ? <p className="text-slate-500">Loading availability…</p> : error ? (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
          <p>{error}</p>
          <Button className="mt-3" onClick={() => void load()}>Retry</Button>
        </div>
      ) : !doctor ? (
        <Card>
          <p className="text-slate-700">Set up your professional profile before managing availability.</p>
          <Link to="/doctor/profile" className="mt-3 inline-block font-semibold text-blue-700">Complete profile →</Link>
        </Card>
      ) : (
        <>
          <Card className="mb-6">
            <h2 className="mb-4 text-lg font-semibold">{editingId ? 'Edit working hours' : 'Add working hours'}</h2>
            <form onSubmit={save} className="grid items-end gap-3 md:grid-cols-5">
              <div>
                <label className="text-sm text-slate-600">Day</label>
                <select
                  value={form.dayOfWeek}
                  onChange={(e) => setForm({ ...form, dayOfWeek: Number(e.target.value) })}
                  className="w-full rounded-lg border px-3 py-2"
                >
                  {DAYS.map((day, index) => <option key={day} value={index}>{day}</option>)}
                </select>
              </div>
              <Input label="Start" type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} required />
              <Input label="End" type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} required />
              <Input label="Duration (min)" type="number" min={5} max={120} value={form.appointmentDuration} onChange={(e) => setForm({ ...form, appointmentDuration: Number(e.target.value) })} required />
              <div className="flex gap-2">
                <Button type="submit">{editingId ? 'Save' : 'Add'}</Button>
                {editingId && <Button type="button" variant="secondary" onClick={() => { setEditingId(null); setForm(initialForm); }}>Cancel</Button>}
              </div>
            </form>
          </Card>
          {items.length === 0 ? (
            <Card><p className="text-slate-500">No working hours added yet.</p></Card>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {items.map((item) => (
                <Card key={item.id} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold">{DAYS[item.dayOfWeek]}{item.isActive ? '' : ' · Inactive'}</p>
                    <p className="text-sm text-slate-600">{item.startTime}–{item.endTime} ({item.appointmentDuration} min)</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => edit(item)}>Edit</Button>
                    <Button variant="danger" onClick={() => void remove(item.id)}>Remove</Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}
