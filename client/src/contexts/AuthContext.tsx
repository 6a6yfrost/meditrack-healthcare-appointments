import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { authService } from '../services/auth.service';
import type { User } from '../types';

interface AuthCtx {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (dto: { fullName: string; email: string; password: string; role: 'PATIENT' | 'DOCTOR' }) => Promise<User>;
  refreshUser: () => Promise<User>;
  logout: () => void;
}

const Ctx = createContext<AuthCtx>({} as AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem('meditrack_token')) {
      localStorage.removeItem('meditrack_user');
      setLoading(false);
      return;
    }

    authService.profile()
      .then(({ id, fullName, email, role, createdAt }) => {
        const verifiedUser = { id, fullName, email, role, createdAt };
        localStorage.setItem('meditrack_user', JSON.stringify(verifiedUser));
        setUser(verifiedUser);
      })
      .catch(() => {
        localStorage.removeItem('meditrack_user');
        localStorage.removeItem('meditrack_token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const persist = (u: User, token: string) => {
    localStorage.setItem('meditrack_token', token);
    localStorage.setItem('meditrack_user', JSON.stringify(u));
    setUser(u);
  };

  const login = async (email: string, password: string) => {
    const { user, token } = await authService.login(email, password);
    persist(user, token);
    return user;
  };

  const register = async (dto: { fullName: string; email: string; password: string; role: 'PATIENT' | 'DOCTOR' }) => {
    const { user, token } = await authService.register(dto);
    persist(user, token);
    return user;
  };

  const refreshUser = async () => {
    const profile = await authService.profile();
    const verifiedUser = {
      id: profile.id,
      fullName: profile.fullName,
      email: profile.email,
      role: profile.role,
      createdAt: profile.createdAt,
    };
    localStorage.setItem('meditrack_user', JSON.stringify(verifiedUser));
    setUser(verifiedUser);
    return verifiedUser;
  };

  const logout = () => {
    localStorage.removeItem('meditrack_token');
    localStorage.removeItem('meditrack_user');
    setUser(null);
  };

  return <Ctx.Provider value={{ user, loading, login, register, refreshUser, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);