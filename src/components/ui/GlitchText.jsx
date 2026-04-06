import './GlitchText.css';

export default function GlitchText({ text, className = "", as: Tag = "span" }) {
  return (
    <Tag className={`glitch-text ${className}`} data-text={text}>
      {text}
    </Tag>
  );
}
