import React, { useState, useEffect, useRef } from 'react';

const styles = {
  container: {
    backdropFilter: 'blur(12px)',
    backgroundColor: 'rgba(255, 240, 246, 0.6)',
    borderRadius: '40px',
    padding: '30px',
    maxWidth: '360px',
    margin: '40px auto',
    fontFamily: "'Fira Sans', sans-serif",
    textAlign: 'center',
    color: '#af2f5b',
    boxShadow: '0 8px 24px rgba(255, 100, 150, 0.15)',
  },
  time: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '20px',
    transition: 'transform 0.2s',
  },
  controls: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
  },
  button: {
    padding: '10px 18px',
    borderRadius: '30px',
    border: 'none',
    backgroundColor: '#ffc7da',
    color: '#871e46',
    fontWeight: 'bold',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'transform 0.15s',
  },
  lapList: {
    textAlign: 'left',
    marginTop: '20px',
    backgroundColor: '#ffeef4',
    padding: '15px',
    borderRadius: '20px',
    maxHeight: '180px',
    overflowY: 'auto',
  },
};

function formatHMS(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export default function StopwatchTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const [anim, setAnim] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          setAnim(true);
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  useEffect(() => {
    if (anim) {
      const t = setTimeout(() => setAnim(false), 150);
      return () => clearTimeout(t);
    }
  }, [anim]);

  const handleLap = () => {
    setLaps(prev => [...prev, formatHMS(seconds)]);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setSeconds(0);
    setLaps([]);
  };

  return (
    <div style={styles.container}>
      <h2>⏱ Stopwatch ⏱</h2>
      <div
        style={{
          ...styles.time,
          transform: anim ? 'scale(1.1)' : 'scale(1)',
          color: anim ? '#c5165b' : '#af2f5b',
        }}
      >
        {formatHMS(seconds)}
      </div>

      <div style={styles.controls}>
        {!running ? (
          <button style={styles.button} onClick={() => setRunning(true)}>Start</button>
        ) : (
          <button style={styles.button} onClick={() => setRunning(false)}>Pause</button>
        )}
        <button style={styles.button} onClick={handleLap} disabled={!running}>Lap</button>
        <button style={styles.button} onClick={handleReset}>Reset</button>
      </div>

      {laps.length > 0 && (
        <div style={styles.lapList}>
          <strong>Lap Times:</strong>
          <ul>
            {laps.map((lap, i) => (
              <li key={i}>⏱ Lap {i + 1}: {lap}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
