import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

// Reusable themed components
function ThemedCard({ title, children, style }) {
  const { theme } = useTheme();
  const card = {
    background: theme.surface,
    border: theme.border,
    borderRadius: 20,
    padding: 18,
    boxShadow: theme.shadow,
    color: theme.text,
    ...style,
  };
  const h = { marginTop: 0, marginBottom: 10, color: theme.accent };
  return (
    <section style={card}>
      {title && <h3 style={h}>{title}</h3>}
      {children}
    </section>
  );
}

function ThemedButton({ children, onClick, disabled, variant = 'primary' }) {
  const { theme, mode } = useTheme();
  const base = {
    padding: '10px 16px',
    borderRadius: 14,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? .6 : 1,
    fontWeight: 700,
    transition: 'transform .1s ease, box-shadow .1s ease',
  };
  const primary = {
    background:
      mode === 'dark'
        ? 'linear-gradient(135deg,#334155,#1f2937)'
        : 'linear-gradient(135deg,#ffb4cd,#ff8fb4)',
    color: '#fff',
    boxShadow: theme.shadow,
  };
  const ghost = {
    background: theme.surfaceAlt,
    color: theme.text,
    border: theme.border,
  };
  const style = { ...base, ...(variant === 'primary' ? primary : ghost) };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={style}
      onMouseEnter={(e) => (e.currentTarget.style.transform = disabled ? '' : 'translateY(-1px)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = '')}
    >
      {children}
    </button>
  );
}

function ThemedInput({ value, onChange, placeholder, type = 'text' }) {
  const { theme } = useTheme();
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      style={{
        width: '100%',
        boxSizing: 'border-box',
        padding: '12px 14px',
        borderRadius: 14,
        border: theme.border,
        background: theme.surfaceAlt,
        color: theme.text,
        outline: 'none',
      }}
    />
  );
}

function ThemedBadge({ children }) {
  const { theme } = useTheme();
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '6px 10px',
        borderRadius: 999,
        background: theme.accentSoft,
        color: theme.accent,
        fontWeight: 700,
      }}
    >
      {children}
    </span>
  );
}

export default function Exercise11ThemeDemo() {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [checked, setChecked] = useState(true);

  const page = {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    padding: 24,
    fontFamily: "'Fira Sans', sans-serif",
  };

  const shell = {
    width: 'min(940px, 96%)',
    background: theme.surface,
    border: theme.border,
    borderRadius: 24,
    padding: 24,
    boxShadow: theme.shadow,
    color: theme.text,
  };

  const grid = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: 16,
    marginTop: 18,
  };

  const link = {
    color: theme.link,
    textDecoration: 'none',
    fontWeight: 700,
    transition: 'color .15s ease',
  };

  return (
    <div style={page}>
      <div style={shell}>
        <h2 style={{ textAlign: 'center', marginTop: 0 }}>Exercise 11 — Theme Switcher</h2>

        {/* Toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <ThemedBadge>Context API + localStorage</ThemedBadge>
          <ThemeToggle />
        </div>

        {/* 3-panels demo */}
        <div style={grid}>
          <ThemedCard title="Panel A">
            <p style={{ margin: 0 }}>
              Theme áp dụng cho <b>card</b>, <b>text</b>, <b>border</b>, <b>shadow</b> và cả{' '}
              <a
                href="https://react.dev/learn/passing-data-deeply-with-context"
                target="_blank"
                rel="noreferrer"
                style={link}
                onMouseEnter={(e) => (e.currentTarget.style.color = theme.linkHover)}
                onMouseLeave={(e) => (e.currentTarget.style.color = theme.link)}
              >
                link
              </a>.
            </p>
          </ThemedCard>

          <ThemedCard title="Panel B">
            <p style={{ marginTop: 0 }}>Mini form theo theme:</p>
            <div style={{ display: 'grid', gap: 10 }}>
              <ThemedInput
                type="email"
                value={email}
                placeholder="you@example.com"
                onChange={(e) => setEmail(e.target.value)}
              />
              <ThemedButton
                onClick={() => alert(`Gửi tới: ${email || '(chưa nhập)'}`)}
                disabled={!email.includes('@')}
              >
                Gửi
              </ThemedButton>
            </div>
          </ThemedCard>

          <ThemedCard title="Panel C">
            <div style={{ display: 'grid', gap: 8 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => setChecked(e.target.checked)}
                />
                <span>Thông báo qua email</span>
              </label>
              <ThemedButton variant="ghost" onClick={() => setChecked((v) => !v)}>
                {checked ? 'Tắt thông báo' : 'Bật thông báo'}
              </ThemedButton>
            </div>
          </ThemedCard>
        </div>
      </div>
    </div>
  );
}
