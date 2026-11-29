import { clamp01, fall, hemAt, liftAt, type Veil } from "@/components/invite/kina/kinaVeilShape";
import { drawHem, drawSequins } from "@/components/invite/kina/kinaVeilTrim";

/**
 * Procedural "al duvak": the sheer red veil of a kına night, sewn with gold sequins and a coin-fringed hem.
 * It hangs from above with soft folds that fan out towards the hem. `sinceLift` is seconds since it was
 * released (negative while it still hangs); it is raised from the middle first, the corners follow.
 */
export const LIFT_SECONDS = 2.5;

const STRIP = 3;
const SHADOW = [70, 9, 22];
const MID = [132, 20, 39];
const LIGHT = [178, 38, 58];
const SHEEN = [206, 66, 76];

const mix = (a: number[], b: number[], k: number) =>
  `rgb(${(a[0] + (b[0] - a[0]) * k) | 0},${(a[1] + (b[1] - a[1]) * k) | 0},${(a[2] + (b[2] - a[2]) * k) | 0})`;

function tulle(k: number): string {
  if (k < 0.45) return mix(SHADOW, MID, k / 0.45);
  return k < 0.82 ? mix(MID, LIGHT, (k - 0.45) / 0.37) : mix(LIGHT, SHEEN, (k - 0.82) / 0.18);
}

let net: CanvasPattern | null = null;
/** The fine mesh of tulle, tiled over the cloth. */
function tulleNet(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  if (net) return net;
  const tile = document.createElement("canvas");
  tile.width = tile.height = 6;
  const t = tile.getContext("2d");
  if (!t) return null;
  t.strokeStyle = "rgba(40,2,10,0.34)";
  t.lineWidth = 0.7;
  t.beginPath();
  t.moveTo(-1, -1);
  t.lineTo(7, 7);
  t.moveTo(7, -1);
  t.lineTo(-1, 7);
  t.stroke();
  net = ctx.createPattern(tile, "repeat");
  return net;
}

function drawCloth(ctx: CanvasRenderingContext2D, v: Veil): void {
  const span = v.w < 640 ? 2.6 : v.w < 1100 ? 4.2 : 6;
  const overhang = v.w * 0.12;
  for (let x = -overhang; x < v.w + overhang; x += STRIP) {
    const u = (x + STRIP / 2) / v.w;
    const hem = hemAt(v, clamp01(u));
    if (hem <= 0) continue;
    const a = u * span * Math.PI * 2 * (1 + liftAt(v, clamp01(u)) * 1.2);
    const k =
      0.5 +
      0.2 * Math.sin(a + 0.6 * Math.sin(v.time * 0.4 + u * 4)) +
      0.13 * Math.sin(a * 1.83 + 1.7 + v.time * 0.27) +
      0.08 * Math.sin(a * 3.1 + 4.2 - v.time * 0.33);
    ctx.fillStyle = tulle(clamp01(k));
    ctx.beginPath();
    ctx.moveTo(fall(v, x, 0), 0);
    ctx.lineTo(fall(v, x + STRIP, 0) + 0.8, 0);
    ctx.lineTo(fall(v, x + STRIP, 1) + 0.8, hem);
    ctx.lineTo(fall(v, x, 1), hem);
    ctx.fill();
  }
}

export function drawKinaVeil(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, sinceLift: number): void {
  const v: Veil = { w, h, time, lift: sinceLift < 0 ? 0 : clamp01(sinceLift / LIFT_SECONDS) };
  ctx.clearRect(0, 0, w, h);
  if (v.lift >= 1) return;
  drawCloth(ctx, v);

  // Mesh, shade and candle glow are laid over the cloth only, so the opening stays clear.
  ctx.globalCompositeOperation = "source-atop";
  const mesh = tulleNet(ctx);
  if (mesh) {
    ctx.fillStyle = mesh;
    ctx.fillRect(0, 0, w, h);
  }
  const shade = ctx.createLinearGradient(0, 0, 0, h);
  shade.addColorStop(0, "rgba(24,2,8,0.72)");
  shade.addColorStop(0.3, "rgba(24,2,8,0)");
  shade.addColorStop(0.72, "rgba(24,2,8,0)");
  shade.addColorStop(1, "rgba(24,2,8,0.45)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.max(w, h) * 0.5);
  glow.addColorStop(0, `rgba(255,186,120,${0.34 + 0.04 * Math.sin(time * 2.3)})`);
  glow.addColorStop(0.45, "rgba(255,150,100,0.1)");
  glow.addColorStop(1, "rgba(255,150,100,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";

  drawSequins(ctx, v);
  drawHem(ctx, v);
}
