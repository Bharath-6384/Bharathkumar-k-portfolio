import React from 'react';
import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'dark' | 'light';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggleTheme }) => {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={onToggleTheme}
      aria-label={isDark ? 'Switch to white theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to White Theme' : 'Switch to Dark Theme'}
    >
      {isDark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
      <span>{isDark ? 'WHITE' : 'DARK'}</span>
    </button>
  );
};
