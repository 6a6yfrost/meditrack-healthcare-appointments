import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import type { Role } from '../../types';

interface Item { to: string; label: string; }

const navFor = (role: Role): Item[] => {
  if (role === 'PATIENT') return [
    { to: '/patient/dashboard', label: 'Dashboard' },
    { to: '/patient/find-doctors', label: 'Find Doctors' },
    { to: '/patient/appointments', label: 'My Appointments' },
    { to: '/patient/history', label: 'History' },
    { to: '/patient/notifications', label: 'Notifications' },
    { to: '/patient/profile', label: 'My Profile' },
  ];
  if (role === 'DOCTOR') return [
    { to: '/doctor/dashboard', label: 'Dashboard' },
    { to: '/doctor/appointments', label: 'My Appointments' },
    { to: '/doctor/patients', label: 'My Patients' },
    { to: '/doctor/availability', label: 'Availability' },
    { to: '/doctor/profile', label: 'My Profile' },
    { to: '/doctor/notifications', label: 'Notifications' },
  ];
  return [
    { to: '/admin', label: 'Overview' },
    { to: '/admin/doctors', label: 'Doctors' },
    { to: '/admin/patients', label: 'Patients' },
    { to: '/admin/specialties', label: 'Specialties' },
    { to: '/admin/appointments', label: 'Appointments' },
  ];
};

export function Sidebar({ role }: { role: Role }) {
  const items = navFor(role);
  const { logout } = useAuth();
  const navigate = useNavigate();
  return (
    <aside className="w-56 bg-primary-900 border-r border-primary-800 min-h-screen p-4 hidden md:block">
      <nav className="space-y-1">
        {items.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            end
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              isActive ? 'bg-pink-400 text-primary-900 shadow-lg shadow-pink-900/20' : 'text-primary-100 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {i.label}
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={() => { logout(); navigate('/login'); }}
        className="mt-6 w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-primary-100 hover:bg-white/10 hover:text-white"
      >
        Logout
      </button>
    </aside>
  );
}