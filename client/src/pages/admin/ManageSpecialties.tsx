import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';
import { specialtiesService } from '../../services/specialties.service';
import type { Specialty } from '../../types';

export function ManageSpecialties() {
  const [items, setItems] = useState<Specialty[]>([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [toast, setToast] = useState<string | null>(null);

  const load = () => specialtiesService.list().then(setItems);
  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    try { await specialtiesService.create(form); setForm({ name: '', description: '' }); setToast('Added'); load(); }
    catch { setToast('Failed'); }
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this specialty?')) return;
    try { await specialtiesService.remove(id); load(); }
    catch { setToast('Cannot delete (may be in use)'); }
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Specialties</h1>
      <Card className="mb-6">
        <form onSubmit={add} className="grid md:grid-cols-3 gap-3 items-end">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Button type="submit">Add</Button>
        </form>
      </Card>
      <div className="space-y-2">
        {items.map((s) => (
          <Card key={s.id} className="flex justify-between items-center">
            <div>
              <p className="font-semibold">{s.name}</p>
              <p className="text-sm text-slate-500">{s.description}</p>
            </div>
            <Button variant="danger" onClick={() => remove(s.id)}>Delete</Button>
          </Card>
        ))}
      </div>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}