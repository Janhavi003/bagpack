'use client';

import { useCallback } from 'react';

const STORAGE_KEY = 'bagpack-theme';

export type Theme = 'light' | 'dark';

export function useTheme() {
  const setTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggleTheme = useCallback(() => {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  return { setTheme, toggleTheme };
}
