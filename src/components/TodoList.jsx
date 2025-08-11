import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

function makeItem(text) {
  return { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, text: text.trim() };
}

export default function TodoList() {
  const { theme } = useTheme();
  const [todos, setTodos] = useState([
    makeItem('Nộp bài web'),
    makeItem('Học react'),
    makeItem('Uống cà phê'),
    makeItem('Xem movie Conan mới nhất'),
  ]);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos((t) => [...t, makeItem(newTodo)]);
    setNewTodo('');
  };

  const wrap = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontFamily: "'Fira Sans', sans-serif", //sửa dấu nháy
  };
  const card = {
    backdropFilter: 'blur(16px)',
    background: theme.surface,
    border: theme.border,
    borderRadius: 24,
    padding: 24,
    width: 'min(520px, 92%)',
    boxShadow: theme.shadow,
    color: theme.text,
  };
  const h = { textAlign: 'center', fontSize: 24, marginBottom: 18, marginTop: 4 };
  const row = { display: 'flex', gap: 10, marginBottom: 16 };
  const input = {
    flexGrow: 2,
    padding: '12px 14px',
    borderRadius: 16,
    border: theme.border,
    outline: 'none',
    fontSize: 16,
    background: theme.surfaceAlt,
    color: theme.text,
    boxSizing: 'border-box',
  };
  const button = {
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #ffb4cd, #ff8fb4)',
    border: 'none',
    borderRadius: 16,
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: 16,
    transition: 'transform .1s ease, box-shadow .1s ease',
    boxShadow: theme.shadow,
  };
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
        <h2 style={h}>Todo List</h2>

        <div style={row}>
          <input
            style={input}
            type="text"
            placeholder="Add a new task..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          />
          <button style={button} onClick={addTodo}>Add</button>
        </div>

        <div>
          {todos.map((t) => (
            <div key={t.id} style={item}>
              {t.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
