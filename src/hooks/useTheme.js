import { useCallback, useEffect, useState } from 'react';

export function useTheme(onThemeChange3D) {
  const [theme, setTheme] = useState('dark');
  const [wipeState, setWipeState] = useState({ active: false, bg: '#0b111a', x: '90%', y: '40px' });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback((e) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const x = e?.clientX ?? window.innerWidth * 0.9;
    const y = e?.clientY ?? 40;
    const bg = next === 'light' ? '#f2eee6' : '#0b111a';

    setWipeState({ active: true, bg, x: `${x}px`, y: `${y}px` });

    setTimeout(() => {
      setTheme(next);
      document.documentElement.setAttribute('data-theme', next);
      if (onThemeChange3D) onThemeChange3D(next);
    }, 220);

    setTimeout(() => {
      setWipeState((prev) => ({ ...prev, active: false }));
    }, 700);
  }, [theme, onThemeChange3D]);

  return { theme, toggleTheme, wipeState };
}
