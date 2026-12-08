import { useEffect, useState } from 'react';
import { appointmentsService } from '../../services/appointments.service';
import { Spinner } from '../ui/Spinner';

interface Props {
  doctorId: string;
  selected: string | null;
  onSelect: (iso: string) => void;
}

export function SlotPicker({ doctorId, selected, onSelect }: Props) {
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [slots, setSlots] = useState<{ startTime: string; endTime: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    appointmentsService.availableSlots(doctorId, date)
      .then(setSlots)
      .catch(() => setSlots([]))
      .finally(() => setLoading(false));
  }, [doctorId, date]);

  return (
    <div>
      <input
        type="date"
        value={date}
        min={new Date().toISOString().slice(0, 10)}
        onChange={(e) => setDate(e.target.value)}
        className="px-3 py-2 border border-slate-300 rounded-lg mb-4"
      />
      {loading ? (
        <Spinner />
      ) : slots.length === 0 ? (
        <p className="text-slate-500 text-sm">No available slots on this day.</p>
      ) : (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
          {slots.map((s) => {
            const iso = s.startTime;
            const label = new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            return (
              <button
                key={iso}
                type="button"
                onClick={() => onSelect(iso)}
                className={`px-3 py-2 text-sm rounded-lg border ${
                  selected === iso
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white border-slate-300 hover:border-primary-400'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}