import React from 'react';
import { NavLink, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

import HelloWorld from './HelloWorld';
import GreetingCard from './GreetingCard';
import Counter from './Counter';
import ToggleVisibility from './ToggleVisibility';
import TodoList from './TodoList';
import FilterableTodoList from './FilterableTodoList';
import Timer from './Timer';
import UserProfile from './UserProfile';
import LoginForm from './LoginForm';
import Exercise11ThemeDemo from './Exercise11ThemeDemo';

const exercises = [
  { id: 1, title: 'HelloWorld', element: <HelloWorld /> },
  {
    id: 2,
    title: 'GreetingCard',
    element: (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px,1fr))',
          gap: 20,
        }}
      >
        <GreetingCard name="Alice" />
        <GreetingCard name="Bob" />
        <GreetingCard name="Charlie" />
      </div>
    ),
  },
  { id: 3, title: 'Counter', element: <Counter /> },
  { id: 4, title: 'ToggleVisibility', element: <ToggleVisibility /> },
  { id: 5, title: 'TodoList', element: <TodoList /> },
  { id: 6, title: 'FilterableTodoList', element: <FilterableTodoList /> },
  { id: 7, title: 'Timer', element: <Timer /> },
  { id: 8, title: 'UserProfile', element: <UserProfile /> },
  { id: 10, title: 'LoginForm', element: <LoginForm /> },
  { id: 11, title: 'ThemeSwitcher', element: <Exercise11ThemeDemo /> },
];

function ExerciseRenderer() {
  const { id } = useParams();
  const item = exercises.find((e) => String(e.id) === String(id));
  if (!item) return <div style={{ color: '#888' }}>Không tìm thấy bài {id}</div>;
  return item.element;
}

export default function Workspace() {
  const [collapsed, setCollapsed] = React.useState(false);
  const { theme } = useTheme();

  const layoutStyle = {
    display: 'flex',
    fontFamily: "'Fira Sans', sans-serif",
    minHeight: 'calc(100dvh - 64px)',
  };

  const sidebarStyle = {
    width: collapsed ? '60px' : '220px',
    transition: 'all 0.3s ease',
    background: theme.surface,
    borderRight: theme.border,
    height: 'calc(100dvh - 64px)',
    padding: '10px',
    boxSizing: 'border-box',
    overflow: 'auto',
    position: 'sticky',
    top: 64, // bám ngay dưới navbar
    color: theme.text,
  };

  const mainStyle = {
    flexGrow: 1,
    padding: '30px',
    minHeight: 'calc(100dvh - 64px)',
    overflowY: 'auto',
    color: theme.text,
  };

  const menuItemBase = {
    display: 'block',
    padding: '10px 16px',
    borderRadius: '8px',
    marginBottom: '8px',
    transition: 'background 0.2s',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    textDecoration: 'none',
  };

  const toggleButtonStyle = {
    marginBottom: '20px',
    padding: '6px 10px',
    cursor: 'pointer',
    fontSize: '14px',
    background: theme.accentSoft,
    color: theme.accent,
    border: 'none',
    borderRadius: '80px',
    width: '100%',
    fontWeight: 700,
  };

  return (
    <div style={layoutStyle}>
      <div style={sidebarStyle}>
        <button
          style={toggleButtonStyle}
          onClick={() => setCollapsed((v) => !v)}
          aria-label={collapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
          title={collapsed ? 'Mở rộng' : 'Thu gọn'}
        >
          {collapsed ? '➡️' : '⬅️'}
        </button>

        {!collapsed &&
          exercises.map(({ id, title }) => (
            <NavLink
              key={id}
              to={`/exercises/${id}`}
              style={({ isActive }) => ({
                ...menuItemBase,
                backgroundColor: isActive ? theme.accentSoft : 'transparent',
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? theme.accent : theme.text,
                border: isActive ? theme.border : 'none',
              })}
            >
              Exercise {id} – {title}
            </NavLink>
          ))}
      </div>

      <div style={mainStyle}>
        <Routes>
          <Route index element={<Navigate to="1" replace />} />
          <Route path=":id" element={<ExerciseRenderer />} />
          <Route path="*" element={<div style={{ color: '#888' }}>Trang không tồn tại</div>} />
        </Routes>
      </div>
    </div>
  );
}
