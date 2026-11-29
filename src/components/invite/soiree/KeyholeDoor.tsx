/** A lacquered salon door with a brass escutcheon; the keyhole itself is cut out so the room shows through. */
export default function KeyholeDoor() {
  return (
    <svg className="sn-door" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sn-lacquer" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b090b" />
          <stop offset="0.5" stopColor="#1b1519" />
          <stop offset="1" stopColor="#0b090b" />
        </linearGradient>
        <linearGradient id="sn-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6e4c28" />
          <stop offset="0.3" stopColor="#f0d6a6" />
          <stop offset="0.55" stopColor="#b98b54" />
          <stop offset="0.8" stopColor="#f6e2bb" />
          <stop offset="1" stopColor="#6e4c28" />
        </linearGradient>
        <linearGradient id="sn-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a3520" />
          <stop offset="0.45" stopColor="#241810" />
          <stop offset="1" stopColor="#3a2917" />
        </linearGradient>
        <radialGradient id="sn-leak" cx="50" cy="45" r="20" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffc983" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffb061" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        fillRule="evenodd"
        fill="url(#sn-lacquer)"
        d="M-60-60H160V160H-60Z M47 43.75A5.2 5.2 0 1 1 53 43.75L55.2 55.5H44.8Z"
      />
      <g fill="none" stroke="#c99e67" strokeOpacity="0.22" strokeWidth="0.25">
        <rect x="22" y="-10" width="56" height="34" rx="1" />
        <rect x="24" y="-10" width="52" height="32" rx="0.6" />
        <rect x="22" y="78" width="56" height="60" rx="1" />
        <rect x="24" y="80" width="52" height="60" rx="0.6" />
      </g>
      <path fillRule="evenodd" fill="url(#sn-leak)" d="M30 45a20 20 0 1 0 40 0a20 20 0 1 0-40 0Z M47 43.75A5.2 5.2 0 1 1 53 43.75L55.2 55.5H44.8Z" />
      <path
        fillRule="evenodd"
        fill="url(#sn-plate)"
        stroke="url(#sn-brass)"
        strokeWidth="0.5"
        d="M50 29.5c6.2 0 10 4.2 10 9.6v19.8c0 5.4-3.8 9.6-10 9.6s-10-4.2-10-9.6V39.1c0-5.4 3.8-9.6 10-9.6Z M47 43.75A5.2 5.2 0 1 1 53 43.75L55.2 55.5H44.8Z"
      />
      <path d="M50 30.6c5.5 0 8.9 3.7 8.9 8.5v19.8c0 4.8-3.4 8.5-8.9 8.5s-8.9-3.7-8.9-8.5V39.1c0-4.8 3.4-8.5 8.9-8.5Z" fill="none" stroke="url(#sn-brass)" strokeOpacity="0.55" strokeWidth="0.18" />
      <g fill="url(#sn-brass)" stroke="#2a1a0c" strokeWidth="0.12">
        <circle cx="50" cy="33.4" r="0.85" />
        <circle cx="50" cy="64.6" r="0.85" />
      </g>
      <path d="M47 43.75A5.2 5.2 0 1 1 53 43.75L55.2 55.5H44.8Z" fill="none" stroke="url(#sn-brass)" strokeWidth="0.3" />
    </svg>
  );
}
