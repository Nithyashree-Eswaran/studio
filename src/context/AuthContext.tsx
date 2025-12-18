"use client";

import { clearUserBookings } from '@/lib/booking';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import React, { createContext, useState, ReactNode, useEffect } from 'react';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, name: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('jaemitym-user');
      return storedUser ? JSON.parse(storedUser) : null;
    }
    return null;
  });
  const router = useRouter();

  useEffect(() => {
    if (user) {
      localStorage.setItem('jaemitym-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('jaemitym-user');
    }
  }, [user]);

  const login = (email: string, name: string) => {
    const mockUser: User = { id: `user-${Date.now()}`, email, name };
    // On new login, clear any previous "demo" data associated with other mock users.
    clearUserBookings(mockUser.id);
    setUser(mockUser);
    router.push('/city-select');
  };

  const logout = () => {
    setUser(null);
    router.push('/');
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
