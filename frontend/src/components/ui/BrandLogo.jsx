import { Link } from "react-router-dom";

function BrandLogo({ to = "/", inverse = false, size = "regular", className = "" }) {
  return (
    <Link to={to} aria-label="Apna PC home" className={`brand-logo ${inverse ? "brand-logo--inverse" : ""} ${className}`}>
      <span className={`brand-logo__mark brand-logo__mark--${size}`} aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <rect x="4.5" y="4.5" width="23" height="17" rx="2.5" />
          <path d="M11 27.5h10M16 21.5v6" />
          <path className="brand-logo__screen" d="M9 9h14v8H9z" />
          <circle className="brand-logo__indicator" cx="23.5" cy="7.5" r="1" />
        </svg>
      </span>
      <span className="brand-logo__wordmark"><span>apna</span><span className="brand-logo__pc">pc</span><span className="brand-logo__period">.</span></span>
    </Link>
  );
}

export default BrandLogo;
