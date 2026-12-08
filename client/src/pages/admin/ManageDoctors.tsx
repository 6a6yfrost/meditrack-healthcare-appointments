import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { Toast } from '../../components/ui/Toast';
import { doctorsService } from '../../services/doctors.service';
import type { Doctor } from '../../types';

export function ManageDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const load = () => doctorsService.list().then(setDoctors);
  useEffect(() => { load().finally(() => setLoading(false)); }, []);

  const deactivate = async (id: string) => {
    if (!confirm('Deactivate this doctor?')) return;
    try { await doctorsService.deactivate(id); setToast('Deactivated'); load(); }
    catch { setToast('Failed'); }
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Manage Doctors</h1>
      {loading ? <Spinner /> : (
        <div className="space-y-3">
          {doctors.map((d) => (
            <Card key={d.id} className="flex justify-between items-center">
              <div>
                <p className="font-semibold">{d.user?.fullName}</p>
                <p className="text-sm text-slate-500">{d.specialty?.name} · {d.isActive ? 'Active' : 'Inactive'}</p>
              </div>
              <Button variant="danger" onClick={() => deactivate(d.id)} disabled={!d.isActive}>Deactivate</Button>
            </Card>
          ))}
        </div>
      )}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}