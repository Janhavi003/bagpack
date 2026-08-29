'use client';

import { useCallback, useEffect, useState } from 'react';
import { AuthSession } from '@/types';
import { getSession, signOut } from '@/lib/auth';

export function useAuth() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => { setSession(getSession()); setReady(true); }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const logout = useCallback(() => { signOut(); setSession(null); }, []);
  return { session, ready, logout, authenticated: session !== null };
}
