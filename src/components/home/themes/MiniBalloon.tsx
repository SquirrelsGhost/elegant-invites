interface MiniBalloonProps {
  className?: string;
  base: string;
  stripe: string;
  band?: string;
}

/** A small striped hot-air balloon with basket, drawn flat like the Cappadocia invitation. */
export default function MiniBalloon({ className, base, stripe, band = "#F2C14E" }: MiniBalloonProps) {
  return (
    <svg viewBox="0 0 40 58" className={className}>
      <path d="M15 42L16.5 48M25 42L23.5 48" stroke="#7A5A3A" strokeWidth="0.7" fill="none" />
      <path d="M20 2C9 2 2 10 2 20C2 29 9 36 15 42H25C31 36 38 29 38 20C38 10 31 2 20 2Z" fill={base} />
      <path d="M20 2C16 6 13.6 13 13.6 20C13.6 29 17 36 18.6 42H21.4C23 36 26.4 29 26.4 20C26.4 13 24 6 20 2Z" fill={stripe} />
      <path d="M8.4 6.6C5 10 3 15 3 20C3 28 9 35 14 40.6C10 34 7 27 7 20C7 15 7.4 10.4 8.4 6.6ZM31.6 6.6C35 10 37 15 37 20C37 28 31 35 26 40.6C30 34 33 27 33 20C33 15 32.6 10.4 31.6 6.6Z" fill={stripe} />
      <path d="M2.2 22C8 25.4 32 25.4 37.8 22C37.6 23.6 37.2 25 36.6 26.4C30 29.4 10 29.4 3.4 26.4C2.8 25 2.4 23.6 2.2 22Z" fill={band} />
      <rect x="16" y="48" width="8" height="6.5" rx="1" fill="#9A6B3F" />
    </svg>
  );
}
