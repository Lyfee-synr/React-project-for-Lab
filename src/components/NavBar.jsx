import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function NavBar() {
  const { theme } = useTheme();

  const bar = {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
    padding: '0 20px',
    background: theme.surface,       // dùng surface theo theme
    borderBottom: theme.border,
    boxShadow: theme.shadow,
    fontFamily: "'Fira Sans', sans-serif",
    color: theme.text,
  };

  const brand = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontWeight: 700,
    color: theme.text,
    letterSpacing: 0.2,
  };

  const linksWrap = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  };

  const linkBase = {
    padding: '8px 14px',
    borderRadius: 999,
    textDecoration: 'none',
    transition: 'all .15s ease',
    color: theme.text,
    fontWeight: 500,
  };

  const item = ({ isActive }) => ({
    ...linkBase,
    backgroundColor: isActive ? theme.accentSoft : 'transparent',
    color: isActive ? theme.accent : theme.text,
    fontWeight: isActive ? 700 : 500,
  });

  return (
    <header style={bar}>
      <div style={brand}>React Lab</div>
      <nav style={linksWrap}>
        <NavLink to="/" style={item} end>Home</NavLink>
        <NavLink to="/about" style={item}>About</NavLink>
        <NavLink to="/contact" style={item}>Contact</NavLink>
        <NavLink to="/exercises" style={item}>Exercises</NavLink>
      </nav>
    </header>
  );
}
