import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DemoUser, OrderRecord } from '../types';
import { useToast } from './ToastContext';

const USERS_KEY = 'elora_demo_users_v1';
const SESSION_KEY = 'elora_demo_session_v1';
const ORDERS_KEY = 'elora_demo_orders_v1';

interface StoredDemoUser extends DemoUser {
  password: string;
}

interface AuthContextValue {
  user: DemoUser | null;
  orders: OrderRecord[];
  login: (email: string, password: string) => { success: boolean; error?: string };
  signup: (fullName: string, email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  recordOrder: (order: OrderRecord) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function loadUsers(): StoredDemoUser[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadSession(): DemoUser | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function loadOrders(): OrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(loadSession);
  const [orders, setOrders] = useState<OrderRecord[]>(loadOrders);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const signup = useCallback(
    (fullName: string, email: string, password: string) => {
      const normalizedEmail = email.trim().toLowerCase();
      const users = loadUsers();
      if (users.some((u) => u.email === normalizedEmail)) {
        return {
          success: false,
          error: 'A demo account with this email already exists in this browser.',
        };
      }
      const newUser: StoredDemoUser = {
        id: `usr-${Date.now()}`,
        fullName: fullName.trim(),
        email: normalizedEmail,
        password,
        joinedAt: new Date().toLocaleDateString('en-IN', {
          month: 'long',
          year: 'numeric',
        }),
      };
      try {
        window.localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
      } catch {
        // Ignore storage errors
      }
      const { password: _ignored, ...publicUser } = newUser;
      setUser(publicUser);
      showToast(`Welcome to ÉLORA, ${publicUser.fullName.split(' ')[0]} (demo account).`);
      return { success: true };
    },
    [showToast]
  );

  const login = useCallback(
    (email: string, password: string) => {
      const normalizedEmail = email.trim().toLowerCase();
      const users = loadUsers();
      const match = users.find((u) => u.email === normalizedEmail && u.password === password);
      if (!match) {
        return {
          success: false,
          error:
            'No matching demo account found in this browser. Please check your credentials or create a demo account.',
        };
      }
      const { password: _ignored, ...publicUser } = match;
      setUser(publicUser);
      showToast(`Signed in as ${publicUser.fullName} (demo mode).`);
      return { success: true };
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out of demo account.', 'info');
  }, [showToast]);

  const recordOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const value = useMemo(
    () => ({ user, orders, login, signup, logout, recordOrder }),
    [user, orders, login, signup, logout, recordOrder]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
