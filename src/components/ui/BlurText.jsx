import { useEffect, useRef, useState } from 'react';
import './BlurText.css';

export default function BlurText({ text, delay = 50, className = "", as: Tag = "p" }) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={`blur-text-container ${className}`}>
      {words.map((word, i) => (
        <span
          key={i}
          className={`blur-text-word ${inView ? 'blur-text-visible' : ''}`}
          style={{ transitionDelay: `${i * delay}ms` }}
        >
          {word}&nbsp;
        </span>
      ))}
    </Tag>
  );
}
