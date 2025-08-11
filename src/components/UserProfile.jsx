import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

function normalizeWebsite(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

export default function UserProfile() {
  const { theme, mode } = useTheme();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUser = async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users/1', { signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setUser(data);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Đã xảy ra lỗi không xác định.');
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchUser(controller.signal);
    return () => controller.abort();
  }, []);

  const wrap = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontFamily: "'Fira Sans', sans-serif",
    color: theme.text,
  };

  const card = {
    width: 'min(680px, 92%)',
    background: theme.surface,
    backdropFilter: 'blur(16px)',
    borderRadius: 24,
    padding: 24,
    boxShadow: theme.shadow,
    border: theme.border,
    color: theme.text,
  };

  const heading = { margin: 0, marginBottom: 16, fontSize: 24, textAlign: 'center' };

  const row = {
    display: 'grid',
    gridTemplateColumns: '120px 1fr',
    gap: 10,
    margin: '10px 0',
  };

  const label = { opacity: 0.9 };
  const value = { fontWeight: 600 };

  const linkStyle = {
    color: theme.link,
    textDecoration: 'none',
    transition: 'color .15s ease',
  };

  const badge = {
    display: 'inline-block',
    padding: '6px 14px',
    borderRadius: 999,
    background: theme.accentSoft,
    color: theme.accent,
    fontWeight: 700,
    marginBottom: 12,
  };

  const primaryBtn = {
    marginTop: 16,
    padding: '10px 20px',
    background:
      mode === 'dark'
        ? 'linear-gradient(135deg,#334155,#1f2937)'
        : 'linear-gradient(135deg,#ffb4cd,#ff8fb4)',
    border: 'none',
    borderRadius: 16,
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: 16,
    transition: 'transform .1s ease, box-shadow .1s ease',
    boxShadow: theme.shadow,
  };

  const spinner = {
    width: 26,
    height: 26,
    border: `3px solid ${theme.accentSoft}`,
    borderTopColor: theme.accent,
    borderRadius: '50%',
    animation: 'spin .8s linear infinite',
  };

  const spinnerWrap = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
    marginTop: 8,
  };

  const keyframes = `
  @keyframes spin { from { transform: rotate(0) } to { transform: rotate(360deg) } }
  `;

  return (
    <div style={wrap}>
      <style>{keyframes}</style>
      <div style={card}>
        <h2 style={heading}>Exercise 8 — UserProfile</h2>

        {loading && (
          <div style={{ textAlign: 'center' }}>
            <div style={badge}>Loading</div>
            <div style={spinnerWrap}>
              <div style={spinner} />
              <span>Đang tải dữ liệu người dùng…</span>
            </div>
          </div>
        )}

        {!loading && error && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ ...badge, background: theme.accentSoft, color: theme.accent }}>Lỗi</div>
            <p style={{ marginTop: 8 }}>
              Không thể tải dữ liệu. Chi tiết: <b>{error}</b>
            </p>
            <button style={primaryBtn} onClick={() => fetchUser(undefined)}>
              Thử lại
            </button>
          </div>
        )}

        {!loading && !error && user && (
          <>
            <div style={badge}>Tải thành công ✔</div>
            <div style={row}>
              <div style={label}>Name</div>
              <div style={value}>{user.name}</div>
            </div>
            <div style={row}>
              <div style={label}>Email</div>
              <div style={value}>{user.email}</div>
            </div>
            <div style={row}>
              <div style={label}>Website</div>
              <div style={value}>
                <a
                  href={normalizeWebsite(user.website)}
                  target="_blank"
                  rel="noreferrer"
                  style={linkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = theme.linkHover)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = theme.link)}
                >
                  {user.website}
                </a>
              </div>
            </div>

            <button style={primaryBtn} onClick={() => fetchUser(undefined)}>
              Reload
            </button>
          </>
        )}
      </div>
    </div>
  );
}
