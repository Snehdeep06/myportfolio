import { useEffect, useState } from 'react';

const CustomScrollbar = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = window.scrollY;
      const progress = (scrolled / documentHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    const handleMouseMove = (e) => {
      if (isDragging) {
        const track = document.querySelector('.custom-scrollbar-track');
        if (track) {
          const rect = track.getBoundingClientRect();
          const percentage = ((e.clientY - rect.top) / rect.height) * 100;
          const scrollPercentage = Math.min(100, Math.max(0, percentage));
          
          const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
          const scrollTo = (scrollPercentage / 100) * documentHeight;
          window.scrollTo(0, scrollTo);
        }
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const handleThumbClick = (e) => {
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleTrackClick = (e) => {
    const track = e.currentTarget;
    const rect = track.getBoundingClientRect();
    const percentage = ((e.clientY - rect.top) / rect.height) * 100;
    
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollTo = (percentage / 100) * documentHeight;
    window.scrollTo({ top: scrollTo, behavior: 'smooth' });
  };

  return (
    <div className="custom-scrollbar-container">
      <div className="custom-scrollbar-track" onClick={handleTrackClick}>
        {/* Section markers */}
        <div className="scrollbar-markers">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="scrollbar-marker" />
          ))}
        </div>
        
        {/* Thumb */}
        <div
          className={`custom-scrollbar-thumb ${isDragging ? 'dragging' : ''}`}
          style={{ top: `${scrollProgress}%` }}
          onMouseDown={handleThumbClick}
        >
          <div className="scrollbar-thumb-inner">
            <span className="scrollbar-icon">📰</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomScrollbar;
