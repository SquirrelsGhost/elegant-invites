import { drawFlame } from "@/components/invite/soiree/candleFlame";

interface Point {
  x: number;
  y: number;
}

const SPARKS = 20;

/** Draws the struck match arcing towards the wick with a trail of sparks; `p` runs 0 → 1, then 1 → 2 while it is drawn away. */
export function drawMatchStrike(ctx: CanvasRenderingContext2D, p: number, from: Point, to: Point, unit: number, time: number): void {
  const ease = (t: number) => 1 - (1 - t) ** 2.2;
  const cx = to.x + unit * 5.5;
  const cy = to.y - unit * 7;
  const at = (t: number): Point => ({
    x: (1 - t) ** 2 * from.x + 2 * (1 - t) * t * cx + t * t * to.x,
    y: (1 - t) ** 2 * from.y + 2 * (1 - t) * t * cy + t * t * to.y,
  });
  const away = Math.max(0, p - 1);
  const travel = ease(Math.min(1, p)) - away * 0.3;
  const head = at(travel);
  const back = at(Math.max(0, travel - 0.06));
  const len = Math.hypot(head.x - back.x, head.y - back.y) || 1;
  const dir = { x: (back.x - head.x) / len, y: (back.y - head.y) / len };
  const flare = 1 + 1.8 * Math.max(0, 1 - p / 0.2);

  ctx.save();
  ctx.globalAlpha = 1 - away;
  ctx.lineCap = "round";
  ctx.lineWidth = Math.max(1.5, unit * 0.09);
  ctx.strokeStyle = "rgba(196, 160, 118, 0.75)";
  ctx.beginPath();
  ctx.moveTo(head.x, head.y);
  ctx.lineTo(head.x + dir.x * unit * 2.8 + unit * 0.5, head.y + dir.y * unit * 2.8 + unit * 1.6);
  ctx.stroke();

  const glow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, unit * 3.2 * flare);
  glow.addColorStop(0, "rgba(255, 246, 220, 0.95)");
  glow.addColorStop(0.18, "rgba(255, 196, 110, 0.5)");
  glow.addColorStop(1, "rgba(255, 150, 70, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(head.x, head.y, unit * 3.2 * flare, 0, Math.PI * 2);
  ctx.fill();
  drawFlame(ctx, head.x, head.y + unit * 0.1, unit * 0.9 * flare, time * 1.6, 1);

  for (let i = 0; i < SPARKS; i += 1) {
    const birth = (i / SPARKS) * 0.6;
    const age = p - birth;
    if (age <= 0 || age > 0.42) continue;
    const origin = at(ease(birth));
    const angle = i * 2.39996;
    const speed = unit * (5 + (i % 5) * 2.4);
    const sx = origin.x + Math.cos(angle) * speed * age;
    const sy = origin.y + Math.sin(angle) * speed * age + unit * 16 * age * age;
    ctx.beginPath();
    ctx.arc(sx, sy, Math.max(0.8, unit * 0.045) * (1 - age), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, ${210 + (i % 3) * 15}, 150, ${1 - age / 0.42})`;
    ctx.fill();
  }
  ctx.restore();
}
