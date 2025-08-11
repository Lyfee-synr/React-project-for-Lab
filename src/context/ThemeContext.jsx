import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

// 🎨 Light palette (pastel brand)
const LIGHT = {
  name: 'light',
  appBg: 'linear-gradient(90deg,#fff3f8,#ecfff8)',
  surface: 'rgba(255,255,255,0.75)',
  surfaceAlt: '#ffffff',
  border: '1px solid rgba(0,0,0,0.06)',
  text: '#7a2a49',
  muted: '#6b7280',
  accent: '#ca4c93',
  accentSoft: '#ffe1f2',
  link: '#e26d96',
  linkHover: '#d14e79',
  ring: '0 0 0 3px rgba(202,76,147,.20)',
  shadow: '0 20px 40px rgba(31,38,135,.12)',
};

// 🌚 Dark palette (modern slate)
const DARK = {
  name: 'dark',
  appBg: 'linear-gradient(135deg,#0b1220,#111827)',
  surface: 'rgba(17,24,39,0.86)',   // slate-900 ~ glass
  surfaceAlt: 'rgba(31,41,55,0.66)',// slate-800
  border: '1px solid rgba(255,255,255,0.10)',
  text: '#e5e7eb',
  muted: '#9ca3af',
  accent: '#f472b6',
  accentSoft: 'rgba(244,114,182,0.16)',
  link: '#f472b6',
  linkHover: '#fb82c0',
  ring: '0 0 0 3px rgba(244,114,182,.30)',
  shadow: '0 20px 48px rgba(0,0,0,.55)',
};

const STORAGE_KEY = 'appThemeMode';

export function ThemeProvider({ children }) {
  const systemDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved || (systemDark ? 'dark' : 'light');
  });

  const theme = mode === 'dark' ? DARK : LIGHT;
  const toggle = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode);
    document.documentElement.setAttribute('data-theme', mode);
    document.body.style.background = theme.appBg;
    document.body.style.color = theme.text;
    document.body.style.transition = 'background .25s ease, color .15s ease';
  }, [mode, theme]);

  const value = useMemo(() => ({ mode, theme, toggle }), [mode, theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
