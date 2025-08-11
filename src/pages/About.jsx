// src/pages/About.jsx
import React from 'react';

export default function About() {
  const wrap = {
    padding: 24,
    fontFamily: "'Fira Sans', sans-serif",
    minHeight: 'calc(100dvh - 64px)',
    background: 'linear-gradient(90deg,#fff3f8,#ecfff8)',
  };
  const card = {
    maxWidth: 720,
    background: 'rgba(255,255,255,0.6)',
    border: '1px solid rgba(255,255,255,0.5)',
    borderRadius: 16,
    padding: 20,
    boxShadow: '0 10px 24px rgba(31,38,135,0.12)',
    color: '#7a2a49',
  };

  return (
    <div style={wrap}>
      <div style={card}>
        <h2>About</h2>
        <p><b>MSc. Tran Vinh Khiem</b> — BCU2025.</p>
        <p>Student: <b>Trương Hoàng Ngọc Nhi</b></p>
        <p>Demo React Router v6 với NavLink active styling.</p>
      </div>
    </div>
  );
}
