import { buildSlab, type Slab } from "@/components/invite/obsidian/obsidianShards";

/**
 * Polished obsidian that cracks along gold veins, then bursts towards the viewer.
 * `sinceCrack` is seconds since the ring was tapped (negative while the slab is whole).
 */
export const CRACK_SECONDS = 1.5;
export const SHATTER_SECONDS = 2.3;

let slab: Slab | null = null;

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function stoneFill(ctx: CanvasRenderingContext2D, w: number, h: number, reach: number): CanvasGradient {
  const stone = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, reach);
  stone.addColorStop(0, "#1d1a15");
  stone.addColorStop(0.5, "#0d0c0a");
  stone.addColorStop(1, "#040404");
  return stone;
}

function sheenFill(ctx: CanvasRenderingContext2D, w: number, h: number, time: number): CanvasGradient {
  const x = w * (0.5 + 0.55 * Math.sin(time * 0.22));
  const sheen = ctx.createLinearGradient(x - w * 0.5, 0, x + w * 0.5, h);
  sheen.addColorStop(0, "rgba(255,244,214,0)");
  sheen.addColorStop(0.46, "rgba(255,244,214,0.02)");
  sheen.addColorStop(0.5, "rgba(255,244,214,0.09)");
  sheen.addColorStop(0.54, "rgba(255,244,214,0.02)");
  sheen.addColorStop(1, "rgba(255,244,214,0)");
  return sheen;
}

/** Radial cracks carry the thick gold; the seams between them stay hairline. */
function traceVeins(ctx: CanvasRenderingContext2D, s: Slab, front: number, radial: boolean): void {
  ctx.beginPath();
  for (const c of s.cracks) {
    const length = Math.hypot(c.bx - c.ax, c.by - c.ay);
    if (c.far - c.near > length * 0.75 !== radial) continue;
    const f = clamp((front - c.near) / (c.far - c.near));
    if (f <= 0) continue;
    ctx.moveTo(c.ax, c.ay);
    ctx.lineTo(c.ax + (c.bx - c.ax) * f, c.ay + (c.by - c.ay) * f);
  }
}

function drawVeins(ctx: CanvasRenderingContext2D, s: Slab, front: number): void {
  ctx.lineCap = "round";
  traceVeins(ctx, s, front, false);
  ctx.strokeStyle = "rgba(226,190,120,0.6)";
  ctx.lineWidth = 0.8;
  ctx.stroke();
  traceVeins(ctx, s, front, true);
  ctx.shadowColor = "rgba(226,186,110,0.95)";
  ctx.shadowBlur = 16;
  ctx.strokeStyle = "rgba(201,164,101,0.6)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#f8ebc8";
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

export function drawObsidian(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, sinceCrack: number): void {
  if (!slab || slab.w !== w || slab.h !== h) slab = buildSlab(w, h);
  const s = slab;
  const stone = stoneFill(ctx, w, h, s.reach);
  const sheen = sheenFill(ctx, w, h, time);
  ctx.clearRect(0, 0, w, h);

  if (sinceCrack < CRACK_SECONDS) {
    const p = clamp(sinceCrack / CRACK_SECONDS);
    const front = (1 - (1 - p) ** 2) * s.reach * 1.35;
    ctx.fillStyle = stone;
    ctx.fillRect(0, 0, w, h);
    for (const shard of s.shards) {
      if (front < shard.dist * s.reach) continue;
      ctx.beginPath();
      shard.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.fillStyle = shard.tint > 0 ? `rgba(255,236,196,${shard.tint * 0.09})` : `rgba(0,0,0,${-shard.tint * 0.45})`;
      ctx.fill();
    }
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
    if (sinceCrack > 0) drawVeins(ctx, s, front);
    return;
  }

  const q = (sinceCrack - CRACK_SECONDS) / SHATTER_SECONDS;
  for (const shard of s.shards) {
    const local = clamp((q - shard.dist * 0.3) / 0.6);
    if (local >= 1) continue;
    const e = 1 - (1 - local) ** 3;
    const dx = shard.cx - w / 2;
    const dy = shard.cy - h / 2;
    const push = e * (0.5 + shard.dist * 0.9);
    ctx.save();
    ctx.globalAlpha = 1 - local ** 1.6;
    ctx.translate(shard.cx + dx * push, shard.cy + dy * push);
    ctx.rotate(shard.spin * e);
    ctx.scale(1 + e * 0.85, 1 + e * 0.85);
    ctx.translate(-shard.cx, -shard.cy);
    ctx.beginPath();
    shard.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = stone;
    ctx.fill();
    ctx.fillStyle = `rgba(246,226,180,${(0.04 + Math.abs(shard.tint) * 0.3) * (0.3 + e * 0.8)})`;
    ctx.fill();
    ctx.strokeStyle = "rgba(232,198,130,0.95)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  const flash = clamp(1 - q / 0.3);
  if (flash > 0) {
    const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, s.reach * (0.3 + q * 2));
    glow.addColorStop(0, `rgba(255,244,214,${flash * 0.85})`);
    glow.addColorStop(0.4, `rgba(226,186,110,${flash * 0.35})`);
    glow.addColorStop(1, "rgba(226,186,110,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
  }
}
