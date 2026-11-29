const CORNERS = ["tl", "tr", "bl", "br"] as const;

/** Fixed illuminated frame around the page, like the ruled border of a manuscript leaf. */
export default function FermanCorners() {
  return (
    <div className="sf-frame" aria-hidden="true">
      {CORNERS.map((corner) => (
        <svg key={corner} className={`sf-corner sf-corner-${corner}`} viewBox="0 0 60 60">
          <path d="M4 56 V22 C4 12 12 4 22 4 H56" />
          <path d="M12 56 V26 C12 18 18 12 26 12 H56" className="sf-corner-fine" />
          <path d="M20 20 C20 32 30 36 34 28 C37 21 28 18 26 24" className="sf-corner-vine" />
          <circle cx="26" cy="24" r="2.2" />
        </svg>
      ))}
    </div>
  );
}
