import { useEffect, useRef, useState } from 'react';
import './ParallaxSection.css';

export default function ParallaxSection({
  children,
  backgroundImage,
  speed = 0.5,
  overlay = true,
  overlayColor = "rgba(0,0,0,0.5)",
  height = "100vh",
  className = ""
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const scrolled = -rect.top * speed;
      setOffset(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div ref={ref} className={`parallax-section ${className}`} style={{ height }}>
      {backgroundImage && (
        <div
          className="parallax-bg"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            transform: `translateY(${offset}px) scale(1.2)`
          }}
        />
      )}
      {overlay && <div className="parallax-overlay" style={{ background: overlayColor }} />}
      <div className="parallax-content">
        {children}
      </div>
    </div>
  );
}
