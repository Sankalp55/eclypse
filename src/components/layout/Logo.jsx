import './Logo.css';

export default function Logo({ size = "default", light = false }) {
  const sizeClass = size === "large" ? "logo-large" : size === "small" ? "logo-small" : "";
  return (
    <div className={`logo ${sizeClass} ${light ? 'logo-light' : ''}`}>
      <div className="logo-icon">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 20C12 15.5 15.5 12 20 12C24.5 12 28 15.5 28 20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
          <path
            d="M20 8V6M20 34V32M8 20H6M34 20H32M11.5 11.5L10 10M30 30L28.5 28.5M28.5 11.5L30 10M10 30L11.5 28.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
      </div>
      <span className="logo-text">ECLYPSE</span>
    </div>
  );
}
