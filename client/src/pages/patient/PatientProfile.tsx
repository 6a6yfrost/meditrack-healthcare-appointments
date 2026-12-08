import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Toast } from '../../components/ui/Toast';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

export function PatientProfile() {
  const { user, refreshUser } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [toast, setToast] = useState<string | null>(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.patch('/users/me', { fullName, email });
      await refreshUser();
      setToast('Profile updated');
    } catch {
      setToast('Update failed');
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Profile</h1>
      <Card className="max-w-lg">
        <form onSubmit={save}>
          <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button type="submit">Save changes</Button>
        </form>
      </Card>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </DashboardLayout>
  );
}