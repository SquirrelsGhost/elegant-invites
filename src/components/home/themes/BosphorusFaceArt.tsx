const STARS = [
  { left: "12%", top: "14%", delay: 0 },
  { left: "30%", top: "7%", delay: 1.4 },
  { left: "58%", top: "11%", delay: 0.6 },
  { left: "8%", top: "52%", delay: 2.2 },
  { left: "90%", top: "44%", delay: 1 },
  { left: "20%", top: "86%", delay: 1.8 },
  { left: "74%", top: "80%", delay: 0.3 },
  { left: "88%", top: "90%", delay: 2.6 },
] as const;

const RINGS = [92, 75, 58, 41] as const;

function square(radius: number, turn: number): string {
  return [0, 1, 2, 3]
    .map((i) => {
      const angle = ((turn + i * 90) * Math.PI) / 180;
      return `${(100 + radius * Math.cos(angle)).toFixed(1)},${(100 + radius * Math.sin(angle)).toFixed(1)}`;
    })
    .join(" ");
}

/** Bosphorus Imperial in miniature: emerald night, crescent moon, stars and the turning star rosette. */
export default function BosphorusFaceArt() {
  return (
    <span aria-hidden="true" className="hx-face hx-face-bosphorus">
      {STARS.map((star) => (
        <i
          key={`${star.left}-${star.top}`}
          className="hx-face-star"
          style={{ left: star.left, top: star.top, animationDelay: `${star.delay}s` }}
        />
      ))}
      <svg viewBox="0 0 200 200" className="hx-face-rosette">
        <circle cx="100" cy="100" r="98" />
        <circle cx="100" cy="100" r="94" strokeDasharray="1 5" />
        {RINGS.map((radius, i) => (
          <g key={radius} opacity={1 - i * 0.18}>
            <polygon points={square(radius, 0)} />
            <polygon points={square(radius, 45)} />
          </g>
        ))}
      </svg>
      <span className="hx-face-moon" />
    </span>
  );
}
