import React, { useState } from 'react';

const containerStyle = {
  background: 'linear-gradient(135deg, #e0fff3, #d2fbee)',
  padding: '30px',
  borderRadius: '20px',
  boxShadow: '0 12px 28px rgba(0, 128, 96, 0.15)',
  maxWidth: '420px',
  margin: '40px auto',
  fontFamily: "'Fira Sans', sans-serif",
  textAlign: 'center',
  color: '#245b4a',
  position: 'relative',
  transition: 'all 0.3s ease-in-out',
};

const buttonStyle = {
  padding: '10px 24px',
  fontSize: '16px',
  borderRadius: '30px',
  border: 'none',
  backgroundColor: '#baf9da',
  color: '#195643',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginBottom: '24px',
  boxShadow: '0 4px 12px rgba(0, 100, 80, 0.15)',
  transition: 'all 0.2s ease',
};

const buttonHoverStyle = {
  ...buttonStyle,
  backgroundColor: '#a7efd0',
  transform: 'scale(1.04)',
};

const paragraphStyle = {
  fontSize: '18px',
  backgroundColor: 'rgba(255, 255, 255, 0.6)',
  padding: '18px',
  borderRadius: '16px',
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
  animation: 'fadeIn 0.4s ease',
};

function ToggleVisibility() {
  const [visible, setVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={containerStyle}>
      <h2 style={{ marginBottom: '10px' }}>Toggle</h2>

      <button
        style={isHovered ? buttonHoverStyle : buttonStyle}
        onClick={() => setVisible(prev => !prev)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {visible ? 'Hide Content' : 'Show Content'}
      </button>

      {visible && (
        <p style={paragraphStyle}>
         Hello, have a nice day! <br /> 
         Click the button to hide or show this text.
        </p>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default ToggleVisibility;
