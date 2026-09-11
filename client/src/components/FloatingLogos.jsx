import { useEffect, useState } from 'react';

const FloatingLogos = () => {
  const logos = [
    { text: 'JS', color: '#F7DF1E', bg: 'rgba(247,223,30,.2)' },
    { text: 'React', color: '#61DAFB', bg: 'rgba(97,218,251,.2)' },
    { text: 'HTML', color: '#E34F26', bg: 'rgba(227,79,38,.2)' },
    { text: 'CSS', color: '#1572B6', bg: 'rgba(21,114,182,.2)' },
    { text: 'Node', color: '#339933', bg: 'rgba(51,153,51,.2)' },
    { text: 'MongoDB', color: '#47A248', bg: 'rgba(71,162,72,.2)' },
    { text: 'Git', color: '#F05032', bg: 'rgba(240,80,50,.2)' },
    { text: 'Python', color: '#3776AB', bg: 'rgba(55,118,171,.2)' },
    { text: 'Java', color: '#007396', bg: 'rgba(0,115,150,.2)' },
    { text: 'C++', color: '#00599C', bg: 'rgba(0,89,156,.2)' },
    { text: 'SQL', color: '#4479A1', bg: 'rgba(68,121,161,.2)' },
    { text: 'PHP', color: '#777BB4', bg: 'rgba(119,123,180,.2)' },
    { text: 'Express', color: '#000000', bg: 'rgba(0,0,0,.15)' },
    { text: 'Vite', color: '#646CFF', bg: 'rgba(100,108,255,.2)' },
    { text: 'npm', color: '#CB3837', bg: 'rgba(203,56,55,.2)' },
    { text: 'TS', color: '#3178C6', bg: 'rgba(49,120,198,.2)' },
    { text: 'Redux', color: '#764ABC', bg: 'rgba(118,74,188,.2)' },
    { text: 'Docker', color: '#2496ED', bg: 'rgba(36,150,237,.2)' },
  ];

  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    // Generate random positions and animations for each logo
    const generatedBubbles = logos.map((logo, index) => ({
      ...logo,
      id: index,
      x: Math.random() * 100, // Random X position (0-100%)
      y: Math.random() * 100, // Random Y position (0-100%)
      size: 50 + Math.random() * 50, // Random size (50-100px)
      duration: 12 + Math.random() * 18, // Random animation duration (12-30s)
      delay: Math.random() * 8, // Random delay (0-8s)
    }));
    setBubbles(generatedBubbles);
  }, []);

  return (
    <div className="floating-logos-container">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="floating-bubble"
          style={{
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animationDuration: `${bubble.duration}s`,
            animationDelay: `${bubble.delay}s`,
            background: bubble.bg,
          }}
        >
          <span style={{ 
            color: bubble.color, 
            fontSize: `${bubble.size * 0.3}px`,
            fontWeight: '700'
          }}>
            {bubble.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default FloatingLogos;
