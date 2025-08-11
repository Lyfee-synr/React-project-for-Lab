import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function LoginForm() {
  const { theme, mode } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });
  const [showPw, setShowPw] = useState(false);
  const [success, setSuccess] = useState(false);

  const emailError = !email ? 'Vui lòng nhập email' : email.includes('@') ? '' : 'Email phải chứa ký tự @';
  const passwordError = !password ? 'Vui lòng nhập mật khẩu' : password.length < 6 ? 'Mật khẩu tối thiểu 6 ký tự' : '';
  const isInvalid = (k) => (k === 'email' ? !!emailError && touched.email : !!passwordError && touched.password);
  const formValid = !emailError && !passwordError;

  const submit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!formValid) return;
    setSuccess(true);
  };

  const wrap = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontFamily: "'Fira Sans', sans-serif",
    color: theme.text,
  };

  const card = {
    width: 'min(520px, 92%)',
    background: theme.surface,
    backdropFilter: 'blur(16px)',
    border: theme.border,
    borderRadius: 24,
    padding: 24,
    boxShadow: theme.shadow,
    color: theme.text,
  };

  const h = { margin: 0, marginBottom: 16, textAlign: 'center' };
  const label = { display: 'block', fontSize: 14, marginBottom: 6, color: theme.muted };

  const input = (invalid) => ({
    width: '100%',
    padding: '12px 14px',
    borderRadius: 16,
    border: invalid ? '1px solid #ff6584' : theme.border,
    background: theme.surfaceAlt,
    outline: 'none',
    fontSize: 15,
    color: theme.text,
    boxSizing: 'border-box',
  });

  const row = { marginBottom: 14 };
  const smallErr = { marginTop: 6, fontSize: 12, color: '#fca5a5' };

  const actions = { marginTop: 8, display: 'flex', alignItems: 'center', gap: 12 };

  const btn = {
    padding: '10px 18px',
    border: 'none',
    borderRadius: 999,
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
    background: mode === 'dark'
      ? 'linear-gradient(135deg,#334155,#1f2937)'
      : 'linear-gradient(135deg,#ffb4cd,#ff8fb4)',
    boxShadow: theme.shadow,
    transition: 'transform .1s ease, box-shadow .1s ease, opacity .1s ease',
  };

  const btnDisabled = { opacity: 0.6, cursor: 'not-allowed' };

  const ghost = {
    padding: '8px 12px',
    borderRadius: 999,
    border: theme.border,
    background: theme.surfaceAlt,
    color: theme.text,
    fontWeight: 600,
    cursor: 'pointer',
  };

  const badge = {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: 999,
    background: theme.accentSoft,
    color: theme.accent,
    fontWeight: 700,
    textAlign: 'center',
    marginBottom: 12,
  };

  return (
    <div style={wrap}>
      <div style={card}>
        <h2 style={h}>Exercise 10 — LoginForm</h2>

        {success && <div style={badge}>Đăng nhập thành công 🎉</div>}

        <form onSubmit={submit} noValidate>
          <div style={row}>
            <label htmlFor="email" style={label}>Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setSuccess(false); }}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              style={input(isInvalid('email'))}
              placeholder="you@example.com"
              aria-invalid={isInvalid('email')}
              aria-describedby="email-error"
            />
            {isInvalid('email') && <div id="email-error" style={smallErr}>{emailError}</div>}
          </div>

          <div style={row}>
            <label htmlFor="password" style={label}>Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="password"
                name="password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setSuccess(false); }}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                style={{ ...input(isInvalid('password')), paddingRight: 96 }}
                placeholder="••••••"
                aria-invalid={isInvalid('password')}
                aria-describedby="password-error"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                style={{ ...ghost, position: 'absolute', right: 6, top: 6 }}
                aria-label={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                {showPw ? 'Hide' : 'Show'}
              </button>
            </div>
            {isInvalid('password') && <div id="password-error" style={smallErr}>{passwordError}</div>}
          </div>

          <div style={actions}>
            <button type="submit" style={{ ...btn, ...(formValid ? {} : btnDisabled) }} disabled={!formValid}>
              Đăng nhập
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
