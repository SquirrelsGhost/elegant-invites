/**
 * Procedural velvet curtain. Each half is a mesh of pleat columns hung from a rail:
 * the top is pulled aside first, the hem lags behind and swings out before settling.
 * `sinceOpen` is seconds since the curtain was released (negative while closed).
 */
const ROWS = 18;
const COLS_PER_FOLD = 26;
const PULL_SECONDS = 2.3;
const HEM_LAG = 0.55;
const GATHERED = 0.085;

const SHADOW = [17, 11, 5];
const MID = [74, 52, 25];
const LIGHT = [158, 119, 62];
const SHEEN = [214, 176, 110];

const easeInOut = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a: number[], b: number[], k: number) =>
  `rgb(${a[0] + (b[0] - a[0]) * k | 0},${a[1] + (b[1] - a[1]) * k | 0},${a[2] + (b[2] - a[2]) * k | 0})`;

/** Velvet reads as mostly deep pile with a soft, narrow catch-light on each pleat crest. */
function pleatColor(theta: number, depth: number): string {
  const facing = Math.sin(theta + 0.9);
  if (facing <= 0) return mix(MID, SHADOW, Math.min(1, (-facing) ** 0.8 * depth));
  const lit = facing ** 2.2;
  return lit > 0.8 ? mix(LIGHT, SHEEN, ((lit - 0.8) / 0.2) ** 2) : mix(MID, LIGHT, lit / 0.8);
}

export function drawVelvetCurtain(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, sinceOpen: number): void {
  const folds = w < 640 ? 5 : w < 1100 ? 7 : 9;
  const cols = folds * COLS_PER_FOLD;
  const half = w * 0.515;
  const top = -h * 0.03;
  const height = h * 1.08;
  const xs = new Float32Array((cols + 1) * (ROWS + 1));

  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";

  for (const side of [-1, 1] as const) {
    for (let r = 0; r <= ROWS; r++) {
      const v = r / ROWS;
      const local = sinceOpen - v * HEM_LAG;
      const pull = sinceOpen < 0 ? 0 : easeInOut(local / PULL_SECONDS);
      const spread = 1 - pull * (1 - GATHERED);
      // Hem swings past its rest position, then settles like heavy cloth.
      const settle = Math.max(0, local - PULL_SECONDS * 0.55);
      const swing = sinceOpen < 0 ? 0 : Math.exp(-1.5 * settle) * Math.sin(4.6 * settle) * v * v * w * 0.05 * Math.min(1, settle * 3);
      const billow = pull * (1 - pull) * 4 * v * w * 0.035;
      const breath = Math.sin(time * 0.7 + v * 2.4 + side) * 5 * v * (1 - pull);
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        const ripple = 0.35 * Math.sin(time * 0.55 + v * 2.1 + u * 3 + side * 1.3) + pull * (1 - pull) * 5 * v;
        const theta = u * folds * Math.PI * 2 + ripple;
        const pleat = u + (Math.sin(theta) * 0.3) / folds;
        const x = pleat * half * spread + (swing + billow + breath) * u;
        xs[r * (cols + 1) + c] = side < 0 ? x : w - x;
      }
    }

    const depth = sinceOpen < 0 ? 1 : 1 + easeInOut(sinceOpen / PULL_SECONDS) * 0.5;
    for (let c = 0; c < cols; c++) {
      const u = (c + 0.5) / cols;
      const theta = u * folds * Math.PI * 2 + 0.35 * Math.sin(time * 0.55 + 1.05 + u * 3 + side * 1.3);
      ctx.fillStyle = c >= cols - 3 ? mix(LIGHT, SHEEN, 0.9) : pleatColor(theta, depth);
      ctx.beginPath();
      for (let r = 0; r <= ROWS; r++) ctx.lineTo(xs[r * (cols + 1) + c] + side * 0.7, top + (r / ROWS) * height);
      for (let r = ROWS; r >= 0; r--) ctx.lineTo(xs[r * (cols + 1) + c + 1] - side * 0.7, top + (r / ROWS) * height);
      ctx.fill();
    }
  }

  // Light and shade laid over the cloth only (source-atop keeps the opening transparent).
  ctx.globalCompositeOperation = "source-atop";
  const shade = ctx.createLinearGradient(0, 0, 0, h);
  shade.addColorStop(0, "rgba(0,0,0,0.62)");
  shade.addColorStop(0.2, "rgba(0,0,0,0)");
  shade.addColorStop(0.62, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.66)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, Math.max(w, h) * 0.6);
  glow.addColorStop(0, "rgba(255,224,160,0.2)");
  glow.addColorStop(1, "rgba(255,224,160,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";
}
