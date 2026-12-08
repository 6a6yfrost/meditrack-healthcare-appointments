import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';
import { dashboardPathForRole } from '../../utils/dashboard-path';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath = user ? dashboardPathForRole(user.role) : '/login';

  return (
    <nav className="bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary-900 rounded-xl flex items-center justify-center text-pink-300 font-bold shadow-sm">M</div>
          <span className="font-bold text-lg text-primary-900">Medi<span className="text-pink-600">Track</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link to="/doctors" className="text-slate-600 hover:text-primary-600">Doctors</Link>
          <Link to="/about" className="text-slate-600 hover:text-primary-600">About</Link>
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button variant="secondary" onClick={() => navigate(dashboardPath)}>Dashboard</Button>
              <Button variant="ghost" onClick={() => { logout(); navigate('/login'); }}>Logout</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => navigate('/login')}>Login</Button>
              <Button onClick={() => navigate('/register')}>Register</Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}