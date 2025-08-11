import React, { useState } from 'react';

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: '#ffedf9ff',
  padding: '30px',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(70, 5, 32, 0.58)',
  maxWidth: '300px',
  margin: '0 auto',
  fontFamily: "'Fira Sans', sans-serif",
  color: '#901c5cff',
  position: 'relative',
  overflow: 'hidden',
};

const countStyle = {
  fontSize: '48px',
  fontWeight: 'bold',
  margin: '20px 0',
  color: '#e43282ff',
};

const buttonGroupStyle = {
  display: 'flex',
  gap: '10px',
};

const buttonStyle = {
  padding: '10px 20px',
  border: 'none',
  borderRadius: '6px',
  fontSize: '16px',
  cursor: 'pointer',
  backgroundColor: '#ffbee3ff',
  color: '#8d0a45ff',
  fontWeight: 'bold',
  transition: 'background 0.2s ease',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
};

// 🌸 random position generator
const getRandomPosition = () => ({
  top: Math.floor(Math.random() * 80) + '%',
  left: Math.floor(Math.random() * 80) + '%',
  transform: `rotate(${Math.floor(Math.random() * 360)}deg)`,
  fontSize: Math.floor(Math.random() * 16 + 16) + 'px',
  opacity: 0.7 + Math.random() * 0.3,
  position: 'absolute',
  pointerEvents: 'none',
  animation: 'floatUp 2s ease-out forwards',
});

function Counter() {
  const [count, setCount] = useState(0);
  const [flowers, setFlowers] = useState([]);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
    const newFlower = { id: Date.now(), style: getRandomPosition() };
    setFlowers(prev => [...prev, newFlower]);
  };

  return (
    <div style={containerStyle}>
      <h2>Counter App</h2>
      <div style={countStyle}>{count}</div>
      <div style={buttonGroupStyle}>
        <button style={buttonStyle} onClick={() => setCount(count - 1)}>–</button>
        <button style={buttonStyle} onClick={() => {
          setCount(0);
          setFlowers([]);
        }}>Reset</button>
        <button style={buttonStyle} onClick={handleIncrement}>+</button>
      </div>

      {flowers.map(flower => (
        <span key={flower.id} style={flower.style}>🌸</span>
      ))}

      {/* Keyframes animation: floatUp */}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-40px); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default Counter;
