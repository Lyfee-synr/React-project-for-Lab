import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function FilterableTodoList() {
  const { theme } = useTheme();

  const [todos] = useState([
    'Đi ngủ sớm','Coi conan','Săn sale shopee','Xem live chị Phiến','Làm bài tập','Ăn cơm',
    'Chở mẹ đi chợ','Làm toán cao cấp','Học tiếng Anh','Chơi game','Đi tập gym',
    'Xem phim hoạt hình','Đọc sách','Nấu ăn','Dọn dẹp nhà cửa','Chơi valorant',
    'Học lập trình','Tham gia câu lạc bộ','Đi dạo công viên','Thử món ăn mới',
  ]);
  const [search, setSearch] = useState('');

  const filtered = todos.filter((t) => t.toLowerCase().includes(search.toLowerCase()));

  const wrap = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontFamily: "'Fira Sans', sans-serif",
  };
  const card = {
    backdropFilter: 'blur(16px)',
    background: theme.surface,
    border: theme.border,
    borderRadius: 28,
    padding: 24,
    width: 'min(520px, 92%)',
    boxShadow: theme.shadow,
    color: theme.text,
  };
  const h = { textAlign: 'center', fontSize: 24, marginBottom: 18, marginTop: 4 };
  const searchInput = {
    padding: '12px 14px',
    borderRadius: 16,
    border: theme.border,
    outline: 'none',
    fontSize: 16,
    width: '100%',
    marginBottom: 18,
    background: theme.surfaceAlt,
    color: theme.text,
    boxSizing: 'border-box',
  };
  const empty = { textAlign: 'center', fontStyle: 'italic', color: theme.muted };
  const item = {
    background: theme.accentSoft,
    padding: '10px 14px',
    marginBottom: 10,
    borderRadius: 16,
    border: theme.border,
    color: theme.text,
  };

  return (
    <div style={wrap}>
      <div style={card}>
        <h2 style={h}>Filterable Todo List</h2>

        <input
          type="text"
          style={searchInput}
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filtered.length === 0 ? (
          <div style={empty}>No matching tasks found 🌸</div>
        ) : (
          filtered.map((t, i) => (
            <div key={i} style={item}>
              {t}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
