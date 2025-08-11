import React from 'react';

const cardStyle = {
  backgroundColor: '#f8e8ee', 
  padding: '20px',
  borderRadius: '12px',
  border: '1px solid #ddd',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', 
  textAlign: 'center',
  fontFamily: 'Arial, sans-serif',
  color: '#4b4b4b',
  minHeight: '150px', // 
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
};

function GreetingCard({ name }) {
  return (
    <div style={cardStyle}>
      <h2 style={{ margin: 0 }}>Hello, {name}!</h2>
      <p style={{ marginTop: '8px' }}>Welcome to React.</p>
    </div>
  );
}

export default GreetingCard;
