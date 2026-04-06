import { useEffect, useRef } from 'react';
import './Aurora.css';

export default function Aurora({ colorStops = ["#1a1610", "#3a3020", "#2a2418"], speed = 0.5, blur = 80, opacity = 0.6, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < 5; i++) {
        const x = w * 0.5 + Math.sin(time * speed * 0.7 + i * 1.3) * w * 0.3;
        const y = h * 0.5 + Math.cos(time * speed * 0.5 + i * 1.7) * h * 0.3;
        const radius = Math.max(w, h) * (0.2 + Math.sin(time * speed * 0.3 + i) * 0.1);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        const colorIdx = i % colorStops.length;
        gradient.addColorStop(0, colorStops[colorIdx] + 'cc');
        gradient.addColorStop(1, colorStops[colorIdx] + '00');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      time += 0.016;
      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [colorStops, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`aurora-canvas ${className}`}
      style={{ filter: `blur(${blur}px)`, opacity }}
    />
  );
}
