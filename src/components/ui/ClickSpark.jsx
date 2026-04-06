import { useCallback, useEffect, useRef } from 'react';
import './ClickSpark.css';

export default function ClickSpark({ children, sparkColor = "#c8a45c", sparkCount = 8, className = "" }) {
  const containerRef = useRef(null);

  const createSpark = useCallback((x, y) => {
    const container = containerRef.current;
    if (!container) return;

    for (let i = 0; i < sparkCount; i++) {
      const spark = document.createElement('div');
      spark.className = 'click-spark-particle';
      spark.style.setProperty('--spark-color', sparkColor);
      const angle = (360 / sparkCount) * i;
      const distance = 30 + Math.random() * 40;
      spark.style.setProperty('--tx', `${Math.cos(angle * Math.PI / 180) * distance}px`);
      spark.style.setProperty('--ty', `${Math.sin(angle * Math.PI / 180) * distance}px`);
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      container.appendChild(spark);
      setTimeout(() => spark.remove(), 600);
    }
  }, [sparkColor, sparkCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handler = (e) => {
      const rect = container.getBoundingClientRect();
      createSpark(e.clientX - rect.left, e.clientY - rect.top);
    };

    container.addEventListener('click', handler);
    return () => container.removeEventListener('click', handler);
  }, [createSpark]);

  return (
    <div ref={containerRef} className={`click-spark-container ${className}`} style={{ position: 'relative' }}>
      {children}
    </div>
  );
}
