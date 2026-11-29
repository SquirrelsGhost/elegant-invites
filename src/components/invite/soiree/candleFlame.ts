function teardrop(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, sway: number): void {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - w * 1.25, y - h * 0.02, x - w * 1.05, y - h * 0.52, x + sway, y - h);
  ctx.bezierCurveTo(x + w * 1.05, y - h * 0.52, x + w * 1.25, y - h * 0.02, x, y);
  ctx.closePath();
}

/** Paints one living candle flame (halo, body, white core, blue root) standing on the point (x, y). */
export function drawFlame(ctx: CanvasRenderingContext2D, x: number, y: number, height: number, time: number, strength: number): void {
  if (strength <= 0.01) return;
  const breath = 1 + 0.07 * Math.sin(time * 9.1) + 0.04 * Math.sin(time * 23.3 + 1.7);
  const h = height * breath * (0.25 + 0.75 * strength);
  const w = height * 0.2 * (0.5 + 0.5 * strength) * (1 + 0.05 * Math.sin(time * 12.7));
  const sway = height * (0.05 * Math.sin(time * 2.3) + 0.025 * Math.sin(time * 7.9 + 0.6));
  const alpha = Math.min(1, strength);

  const halo = ctx.createRadialGradient(x, y - h * 0.5, 0, x, y - h * 0.5, h * 1.7);
  halo.addColorStop(0, `rgba(255, 204, 128, ${0.5 * alpha})`);
  halo.addColorStop(0.4, `rgba(255, 160, 80, ${0.16 * alpha})`);
  halo.addColorStop(1, "rgba(255, 150, 70, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(x - h * 1.7, y - h * 2.2, h * 3.4, h * 3.4);

  ctx.save();
  ctx.shadowColor = `rgba(255, 150, 60, ${0.85 * alpha})`;
  ctx.shadowBlur = h * 0.28;
  const body = ctx.createLinearGradient(0, y, 0, y - h);
  body.addColorStop(0, `rgba(96, 132, 255, ${0.3 * alpha})`);
  body.addColorStop(0.16, `rgba(255, 168, 62, ${0.86 * alpha})`);
  body.addColorStop(0.5, `rgba(255, 214, 122, ${0.97 * alpha})`);
  body.addColorStop(0.84, `rgba(255, 172, 74, ${0.72 * alpha})`);
  body.addColorStop(1, "rgba(255, 120, 40, 0)");
  teardrop(ctx, x, y, w, h, sway);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.restore();

  const core = ctx.createLinearGradient(0, y, 0, y - h * 0.66);
  core.addColorStop(0, `rgba(255, 250, 236, ${0.15 * alpha})`);
  core.addColorStop(0.42, `rgba(255, 251, 233, ${0.96 * alpha})`);
  core.addColorStop(1, "rgba(255, 236, 170, 0)");
  teardrop(ctx, x, y - h * 0.05, w * 0.56, h * 0.62, sway * 0.5);
  ctx.fillStyle = core;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(x, y - h * 0.07, w * 0.72, h * 0.09, 0, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(72, 112, 255, ${0.42 * alpha})`;
  ctx.fill();
}
