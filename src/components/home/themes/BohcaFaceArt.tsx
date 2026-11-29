const CORNERS = ["tl", "tr", "bl", "br"] as const;

/** Zümrüt Bohça in miniature: emerald velvet, the gold running stitch and embroidered tulip buds. */
export default function BohcaFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-bohca">
      <span className="hx-face-stitch" />
      {CORNERS.map((corner) => (
        <svg key={corner} viewBox="0 0 24 24" className={`hx-face-tulip hx-face-tulip-${corner}`}>
          <path d="M12 23C11 18 8 16 4 15C5 19 8 22 12 23ZM12 23C13 18 16 16 20 15C19 19 16 22 12 23Z" opacity="0.8" />
          <path d="M12 16C8.6 16 7 13.4 7 10.6C7 8 8 5.4 9 3.4C10 4.6 10.8 5.4 12 5.8C13.2 5.4 14 4.6 15 3.4C16 5.4 17 8 17 10.6C17 13.4 15.4 16 12 16Z" />
          <path d="M12 2C10.4 4.6 9.8 7.4 9.8 10C9.8 12.6 10.6 14.6 12 16C13.4 14.6 14.2 12.6 14.2 10C14.2 7.4 13.6 4.6 12 2Z" fill="#F6E3A8" />
        </svg>
      ))}
    </span>
  );
}
