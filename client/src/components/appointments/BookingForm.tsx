import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentsService } from '../../services/appointments.service';
import { SlotPicker } from './SlotPicker';
import { Button } from '../ui/Button';
import { Toast } from '../ui/Toast';

export function BookingForm({ doctorId }: { doctorId: string }) {
  const [slot, setSlot] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slot) {
      setToast({ msg: 'Please pick a slot', type: 'error' });
      return;
    }
    setLoading(true);
    try {
      await appointmentsService.book({ doctorId, startTime: slot, reason: reason || undefined });
      setToast({ msg: 'Appointment booked!', type: 'success' });
      setTimeout(() => navigate('/patient/appointments'), 800);
    } catch (err: any) {
      setToast({ msg: err?.response?.data?.message ?? 'Booking failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <h3 className="font-semibold text-slate-800 mb-2">1. Pick a date and time</h3>
        <SlotPicker doctorId={doctorId} selected={slot} onSelect={setSlot} />
      </div>
      <div>
        <h3 className="font-semibold text-slate-800 mb-2">2. Reason for visit (optional)</h3>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={300}
          rows={3}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="Short reason for the appointment"
        />
      </div>
      <Button type="submit" disabled={loading}>{loading ? 'Booking…' : 'Confirm booking'}</Button>
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </form>
  );
}