/** A henna cone wrapped in terracotta foil; its tip sits at the bottom centre of the drawing. */
export default function HennaCone() {
  return (
    <svg viewBox="-24 -140 48 142" aria-hidden="true">
      <defs>
        <linearGradient id="th-cone-foil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f3d1e" />
          <stop offset="0.38" stopColor="#d77a4b" />
          <stop offset="0.62" stopColor="#bf5f34" />
          <stop offset="1" stopColor="#7c3217" />
        </linearGradient>
      </defs>
      <path d="M0 0L-16 -102Q0 -110 16 -102Z" fill="url(#th-cone-foil)" />
      <path d="M-16 -102Q-7 -118 -11 -136Q-2 -122 3 -138Q6 -122 13 -132Q10 -114 16 -102Q0 -110 -16 -102Z" fill="#5a2411" />
      <g fill="none" stroke="#fbe9d0" strokeWidth="1.3" strokeLinecap="round">
        <path d="M-5.6 -36Q0 -39 5.6 -36M-6.6 -42Q0 -45 6.6 -42M-11.6 -74Q0 -80 11.6 -74" opacity="0.9" />
        <path d="M-9 -58Q-4 -64 0 -58Q4 -52 9 -58" opacity="0.7" />
      </g>
      <circle cy="-1" r="1.6" fill="#5a2411" />
    </svg>
  );
}
