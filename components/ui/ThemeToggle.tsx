'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export default function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="btn icon-btn"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      <Sun className="theme-sun" size={16} />
      <Moon className="theme-moon" size={16} />
    </button>
  );
}
