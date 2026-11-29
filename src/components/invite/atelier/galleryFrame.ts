const INK = "18,18,18";

/**
 * The single framed piece on the far wall, plus pulsing corner marks while the guest has not tapped yet
 * (`idleTime` is the clock in seconds, or null once the walk has started).
 */
export function drawFarFrame(
  ctx: CanvasRenderingContext2D,
  vx: number,
  vy: number,
  halfW: number,
  halfH: number,
  scale: number,
  idleTime: number | null,
): void {
  const lift = Math.min(scale * 2, 1.4);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.2)";
  ctx.shadowBlur = 26 * lift;
  ctx.shadowOffsetY = 12 * lift;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(vx - halfW, vy - halfH, halfW * 2, halfH * 2);
  ctx.shadowColor = "transparent";
  ctx.lineWidth = Math.max(1.2, 3 * scale);
  ctx.strokeStyle = `rgb(${INK})`;
  ctx.strokeRect(vx - halfW, vy - halfH, halfW * 2, halfH * 2);
  if (idleTime !== null) {
    const pulse = 0.5 + 0.5 * Math.sin(idleTime * 2.2);
    const gap = 10 + pulse * 7;
    const arm = 12;
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${INK},${0.25 + pulse * 0.55})`;
    ctx.beginPath();
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
      const cx = vx + sx * (halfW + gap);
      const cy = vy + sy * (halfH + gap);
      ctx.moveTo(cx - sx * arm, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy - sy * arm);
    }
    ctx.stroke();
  }
  ctx.restore();
}
