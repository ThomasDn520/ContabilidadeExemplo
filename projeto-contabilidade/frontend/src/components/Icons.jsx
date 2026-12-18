export function MpMonogramSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 76 48"
      width="44"
      height="28"
      fill="none"
      aria-hidden="true"
    >
      {/* M em dourado inspirado na LOGOMP.jpg */}
      <path
        d="M6 42V7H13.4L27.2 30.2L41 7H47.6L28 39.8L25.4 35.6L13.2 15.2V42H6Z"
        fill="#D4AF37"
      />
      {/* Traço diagonal prateado entre M e P */}
      <path d="M31.6 43.2L43.2 24.4L34.6 43.2H31.6Z" fill="#C4C9D4" />
      {/* P em prateado inspirado na LOGOMP.jpg */}
      <path
        d="M42.8 42V22.4L48.6 13C50.4 12.7 52.3 12.6 54.2 12.6C63 12.6 68.6 17.3 68.6 24.8C68.6 32.5 62.7 37.3 53.6 37.3H49.6V42H42.8ZM49.6 31.6H53.3C58.6 31.6 61.6 29 61.6 24.8C61.6 20.6 58.6 18.2 53.5 18.2H51.8L49.6 21.8V31.6Z"
        fill="#D5D9E2"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function InstagramIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function PillarIcon({ name, className = '' }) {
  switch (name) {
    case 'scale':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v18" />
          <path d="M5 7h14" />
          <path d="M8 21h8" />
          <path d="M5 7l-3 6h6l-3-6z" />
          <path d="M19 7l-3 6h6l-3-6z" />
        </svg>
      );
    case 'shield':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'clock':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      );
    case 'compass':
    default:
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
  }
}

export function ArrowUpRightIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function MenuIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="8" y1="17" x2="20" y2="17" />
    </svg>
  );
}

export function CloseIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

export function DiamondMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      width="9"
      height="9"
      fill="currentColor"
      aria-hidden="true"
    >
      <polygon points="6,0.5 11.5,6 6,11.5 0.5,6" />
    </svg>
  );
}
