import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { mode, toggle, theme } = useTheme();

  const wrap = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    padding: 6,
    borderRadius: 999,
    background: theme.accentSoft,
    border: theme.border,
  };
  const btn = {
    border: 'none',
    borderRadius: 999,
    padding: '8px 14px',
    cursor: 'pointer',
    background: mode === 'dark'
      ? 'linear-gradient(135deg,#334155,#1f2937)'
      : 'linear-gradient(135deg,#ffb4cd,#ff8fb4)',
    color: '#fff',
    fontWeight: 700,
    boxShadow: theme.shadow,
  };
  const label = { color: theme.text, opacity: .9, fontWeight: 600 };

  return (
    <div style={wrap}>
      <span style={label}>{mode === 'dark' ? 'Dark mode' : 'Light mode'}</span>
      <button style={btn} onClick={toggle} aria-label="Toggle theme">
        {mode === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
      </button>
    </div>
  );
}
