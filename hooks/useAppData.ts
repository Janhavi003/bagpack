'use client';

import { useCallback, useEffect, useState } from 'react';
import { AppData } from '@/types';
import { emptyAppData, loadData, saveData } from '@/lib/storage';

export function useAppData(username?: string) {
  const [data, setData] = useState<AppData | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!username) return;
      const existing = loadData(username);
      if (existing) {
        setData(existing);
        return;
      }
      const empty = emptyAppData();
      saveData(username, empty);
      setData(empty);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [username]);

  const persist = useCallback((next: AppData) => {
    setData(next);
    if (username) saveData(username, next);
  }, [username]);

  return { data, ready: data !== null, persist, setData };
}
