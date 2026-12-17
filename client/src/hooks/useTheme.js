import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'serenemind_theme';

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'evening' || saved === 'daylight') return saved;
    } catch {
      // ignore storage failure
    }
    return 'daylight';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'daylight' ? 'evening' : 'daylight'));
  }, []);

  return { theme, setTheme, toggleTheme };
}
