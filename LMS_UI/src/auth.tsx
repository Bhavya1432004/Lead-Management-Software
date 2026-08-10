import React, { createContext, useContext, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export type UserRole = 'admin' | 'sales' | 'manager';

export interface AuthUser {
  username: string;
  role: UserRole;
  token: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const roleMappings: Record<string, UserRole> = {
  admin: 'admin',
  sales: 'sales',
  manager: 'manager'
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const navigate = useNavigate();

  const login = async (username: string, password: string) => {
    if (!username || !password) {
      return Promise.reject(new Error('Username and password are required.'));
    }

    const role = roleMappings[username.toLowerCase()] ?? 'sales';

    const authUser: AuthUser = {
      username,
      role,
      token: 'fake-jwt-token'
    };

    setUser(authUser);

    const redirectPath = role === 'admin' ? '/admin' : role === 'manager' ? '/manager' : '/sales';
    navigate(redirectPath, { replace: true });
  };

  const logout = () => {
    setUser(null);
    navigate('/login', { replace: true });
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
