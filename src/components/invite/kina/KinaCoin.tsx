interface KinaCoinProps {
  className?: string;
}

const STAR = "M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6Z";

/** The gold coin with its red satin bow that guests pin on at a kına: here it seals the veil. */
export default function KinaCoin({ className }: KinaCoinProps) {
  return (
    <svg viewBox="0 0 200 224" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sk-coin-face" cx="0.36" cy="0.28" r="0.95">
          <stop offset="0" stopColor="#fff4d2" />
          <stop offset="0.34" stopColor="#edcb7c" />
          <stop offset="0.72" stopColor="#c59540" />
          <stop offset="1" stopColor="#8d6424" />
        </radialGradient>
        <linearGradient id="sk-coin-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f6b33" />
          <stop offset="0.28" stopColor="#f6e6bd" />
          <stop offset="0.52" stopColor="#b98a3a" />
          <stop offset="0.78" stopColor="#fff7e1" />
          <stop offset="1" stopColor="#8f6b33" />
        </linearGradient>
        <linearGradient id="sk-bow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2515c" />
          <stop offset="0.55" stopColor="#b3233a" />
          <stop offset="1" stopColor="#7a1223" />
        </linearGradient>
      </defs>

      <g transform="translate(100 130)">
        <circle r="82" fill="url(#sk-coin-rim)" />
        <circle r="79" fill="none" stroke="#6f4c14" strokeWidth="5" strokeDasharray="1.1 2.5" opacity="0.5" />
        <circle r="73" fill="url(#sk-coin-face)" />
        <circle r="73" fill="none" stroke="#8d6424" strokeWidth="0.9" />
        <circle r="66" fill="none" stroke="#9a6f2a" strokeWidth="2.4" strokeDasharray="0.1 5.3" strokeLinecap="round" />
        <circle r="59" fill="none" stroke="#a67a30" strokeWidth="0.8" />
        <path d={STAR} transform="translate(0 -43)" fill="#8a5f1f" />
        <path d={STAR} transform="translate(0 43)" fill="#8a5f1f" />
        <path d="M-34 -43 H-12 M12 -43 H34 M-34 43 H-12 M12 43 H34" stroke="#8a5f1f" strokeWidth="0.9" />
        <path className="sk-coin-shine" d="M-52 -40 A66 66 0 0 1 -8 -65" fill="none" stroke="#fffbe9" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
      </g>

      <g className="sk-bow">
        <path d="M100 47 C92 62 82 72 70 80 L80 88 C92 78 100 66 103 52Z" fill="url(#sk-bow)" />
        <path d="M100 47 C108 62 118 72 130 80 L120 88 C108 78 100 66 97 52Z" fill="url(#sk-bow)" />
        <path d="M100 44 C84 20 54 20 50 37 C47 52 74 58 100 47Z" fill="url(#sk-bow)" />
        <path d="M100 44 C116 20 146 20 150 37 C153 52 126 58 100 47Z" fill="url(#sk-bow)" />
        <path d="M94 43 C80 32 64 31 57 39 M106 43 C120 32 136 31 143 39" fill="none" stroke="#ffb4b4" strokeWidth="1.1" opacity="0.55" strokeLinecap="round" />
        <rect x="92" y="36" width="16" height="16" rx="5" fill="#c12f43" />
        <path d="M95 39 H105" stroke="#ffb4b4" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}
