import './GradientText.css';

export default function GradientText({
  children,
  from = "#c8a45c",
  via = "#d4a574",
  to = "#eab308",
  className = "",
  animate = true,
  as: Tag = "span"
}) {
  return (
    <Tag
      className={`gradient-text ${animate ? 'gradient-text-animate' : ''} ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${from}, ${via}, ${to}, ${from})`,
        backgroundSize: animate ? '300% 300%' : '100% 100%'
      }}
    >
      {children}
    </Tag>
  );
}
