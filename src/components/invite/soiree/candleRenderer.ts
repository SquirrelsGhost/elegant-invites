import { drawFlame } from "@/components/invite/soiree/candleFlame";
import { drawMatchStrike } from "@/components/invite/soiree/matchStrike";

export const STRIKE_SECONDS = 1.05;
export const IGNITE_SECONDS = 1.8;

/** Where the taper stands: centred, wick at 83 % of the height; `unit` is the candle's width. */
export function candleGeometry(w: number, h: number): { x: number; wickY: number; unit: number } {
  return { x: w / 2, wickY: h * 0.83, unit: Math.max(22, Math.min(44, Math.min(w, h) * 0.06)) };
}

function drawWax(ctx: CanvasRenderingContext2D, x: number, topY: number, unit: number, bottom: number, glow: number): void {
  const half = unit / 2;
  const shape = () => {
    ctx.beginPath();
    ctx.rect(x - half, topY, unit, bottom - topY);
    ctx.ellipse(x, topY, half, half * 0.3, 0, 0, Math.PI * 2);
    ctx.rect(x - half - unit * 0.05, topY - 1, unit * 0.2, unit * 1.15);
    ctx.arc(x - half + unit * 0.05, topY + unit * 1.15, unit * 0.1, 0, Math.PI * 2);
  };

  ctx.save();
  shape();
  const night = ctx.createLinearGradient(x - half, 0, x + half, 0);
  night.addColorStop(0, "#4a4552");
  night.addColorStop(0.2, "#231e23");
  night.addColorStop(1, "#100d10");
  ctx.fillStyle = night;
  ctx.fill();
  ctx.clip();

  ctx.globalAlpha = glow;
  const wax = ctx.createLinearGradient(0, topY, 0, topY + unit * 7);
  wax.addColorStop(0, "#fff3d6");
  wax.addColorStop(0.14, "#f1d6a8");
  wax.addColorStop(0.5, "#b0825e");
  wax.addColorStop(1, "#33231f");
  ctx.fillStyle = wax;
  ctx.fillRect(x - unit, topY - unit, unit * 2, bottom - topY + unit);

  const round = ctx.createLinearGradient(x - half, 0, x + half, 0);
  round.addColorStop(0, "rgba(44, 18, 8, 0.6)");
  round.addColorStop(0.32, "rgba(44, 18, 8, 0)");
  round.addColorStop(0.68, "rgba(44, 18, 8, 0)");
  round.addColorStop(1, "rgba(44, 18, 8, 0.6)");
  ctx.fillStyle = round;
  ctx.fillRect(x - unit, topY - unit, unit * 2, bottom - topY + unit);

  const melt = ctx.createRadialGradient(x, topY + half * 0.4, 0, x, topY + half * 0.4, unit * 1.7);
  melt.addColorStop(0, "rgba(255, 214, 140, 0.75)");
  melt.addColorStop(1, "rgba(255, 190, 110, 0)");
  ctx.fillStyle = melt;
  ctx.fillRect(x - unit, topY - unit, unit * 2, unit * 4);
  ctx.restore();
}

/**
 * One frame of the candle scene on a transparent canvas.
 * `light` 0 → 1 is how far the flame has caught, `strike` 0 → 1 is the match on its way, 1 → 2 the match leaving (negative: no match).
 */
export function drawCandle(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, light: number, strike: number): void {
  const { x, wickY, unit } = candleGeometry(w, h);
  const lit = Math.max(0, Math.min(1, light));
  const flicker = 1 + 0.05 * Math.sin(time * 11.3) * Math.sin(time * 3.1);
  ctx.clearRect(0, 0, w, h);

  if (lit > 0) {
    const radius = Math.max(w, h) * (0.3 + 0.55 * lit) * flicker;
    const room = ctx.createRadialGradient(x, wickY - unit * 1.4, 0, x, wickY - unit * 1.4, radius);
    room.addColorStop(0, `rgba(255, 190, 112, ${0.4 * lit})`);
    room.addColorStop(0.22, `rgba(236, 150, 78, ${0.16 * lit})`);
    room.addColorStop(0.6, `rgba(180, 96, 52, ${0.05 * lit})`);
    room.addColorStop(1, "rgba(180, 96, 52, 0)");
    ctx.fillStyle = room;
    ctx.fillRect(0, 0, w, h);
  }

  const matchGlow = strike >= 0 ? (0.05 + 0.3 * Math.min(1, strike) ** 3) * Math.min(1, 2 - strike) : 0;
  drawWax(ctx, x, wickY + unit * 0.42, unit, h + 4, Math.min(1, lit * flicker + matchGlow));

  ctx.lineCap = "round";
  ctx.lineWidth = Math.max(1.6, unit * 0.07);
  ctx.strokeStyle = lit > 0.05 ? "#2a1408" : "#3d3940";
  ctx.beginPath();
  ctx.moveTo(x, wickY + unit * 0.42);
  ctx.quadraticCurveTo(x + unit * 0.02, wickY + unit * 0.2, x + unit * 0.05, wickY);
  ctx.stroke();

  drawFlame(ctx, x + unit * 0.03, wickY + unit * 0.14, unit * 2.7, time, light);

  if (strike >= 0 && strike < 2) {
    const from = { x: x + Math.min(w * 0.46, unit * 9), y: wickY + unit * 2.2 };
    drawMatchStrike(ctx, strike, from, { x: x + unit * 0.05, y: wickY }, unit, time);
  }
}
