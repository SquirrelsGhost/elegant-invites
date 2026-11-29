const BUBBLES = [
  { left: "24%", size: 2.2, delay: 0, duration: 7 },
  { left: "38%", size: 1.3, delay: 2.6, duration: 6 },
  { left: "55%", size: 2.8, delay: 1.2, duration: 8.5 },
  { left: "68%", size: 1.6, delay: 4.1, duration: 6.5 },
  { left: "77%", size: 2.1, delay: 3.2, duration: 7.5 },
] as const;

/** Velvet Champagne in miniature: drawn-back velvet drapes, the gold arch and rising champagne bubbles. */
export default function VelvetFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-velvet">
      <span className="hx-face-arch" />
      {BUBBLES.map((bubble) => (
        <i
          key={bubble.left}
          className="hx-face-bubble"
          style={{
            left: bubble.left,
            width: `${bubble.size}cqmin`,
            animationDelay: `${bubble.delay}s`,
            animationDuration: `${bubble.duration}s`,
          }}
        />
      ))}
      <span className="hx-face-drape hx-face-drape-left" />
      <span className="hx-face-drape hx-face-drape-right" />
    </span>
  );
}
