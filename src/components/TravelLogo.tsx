import './TravelLogo.css';

type TravelLogoProps = {
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
};

export default function TravelLogo({ showText = true, size = 'md' }: TravelLogoProps) {
  return (
    <div className={`travel-logo travel-logo--${size}`}>
      <div className="travel-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" role="img" aria-label="Travel logo">
          <defs>
            <linearGradient id="travel-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5b6cff" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="18" fill="url(#travel-logo-gradient)" />
          <path
            d="M19 40.5H41.5"
            stroke="rgba(255,255,255,0.95)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M26 25.5L39.8 18.5C40.6 18.1 41.6 18.8 41.4 19.7L39.1 28.8L46.4 33.7C47.1 34.2 47.1 35.3 46.3 35.7L42.2 37.9L39.1 35.7L32.8 39.1C32.1 39.5 31.2 39.2 30.9 38.4L26.2 27.2C25.9 26.5 26.1 25.8 26.7 25.4L26 25.5Z"
            fill="white"
          />
          <path
            d="M30.1 30.8L42.2 24.7"
            stroke="rgba(91,108,255,0.55)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {showText && <span className="travel-logo__text">DoraTravel</span>}
    </div>
  );
}