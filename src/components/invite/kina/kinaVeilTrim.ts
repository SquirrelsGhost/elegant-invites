import { fall, hemAt, type Veil } from "@/components/invite/kina/kinaVeilShape";

/** Gold sequins sewn on in a diamond lattice; a few catch the candlelight at any moment. */
export function drawSequins(ctx: CanvasRenderingContext2D, v: Veil): void {
  const gap = v.w < 640 ? 28 : 36;
  const rows = Math.floor((v.h * 0.9) / gap) - 1;
  for (const bright of [false, true]) {
    ctx.fillStyle = bright ? "rgba(255,232,176,1)" : "rgba(226,178,94,0.9)";
    ctx.beginPath();
    for (let r = 1; r <= rows; r++) {
      const share = (r * gap) / (v.h * 0.9);
      for (let c = -4; c * gap < v.w + gap * 4; c++) {
        const x = (c + (r % 2) * 0.5) * gap;
        const sx = fall(v, x, share);
        if (sx < -4 || sx > v.w + 4) continue;
        const glint = Math.sin(v.time * 1.3 + r * 12.99 + c * 78.23) ** 10;
        if (glint > 0.82 !== bright) continue;
        const hem = hemAt(v, Math.min(1, Math.max(0, x / v.w)));
        if (hem <= 8) continue;
        const y = share * hem;
        if (!bright) {
          ctx.moveTo(sx + 1.7, y);
          ctx.arc(sx, y, 1.7, 0, Math.PI * 2);
          continue;
        }
        const s = 2.5 + (glint - 0.82) * 22;
        ctx.moveTo(sx, y - s);
        ctx.quadraticCurveTo(sx, y, sx + s, y);
        ctx.quadraticCurveTo(sx, y, sx, y + s);
        ctx.quadraticCurveTo(sx, y, sx - s, y);
        ctx.quadraticCurveTo(sx, y, sx, y - s);
      }
    }
    ctx.fill();
  }
}

/** Embroidered gold border with a lace of scallops, a small coin swinging from each. */
export function drawHem(ctx: CanvasRenderingContext2D, v: Veil): void {
  const coins = Math.max(10, Math.round(v.w / 34));
  const gold = ctx.createLinearGradient(0, 0, v.w, 0);
  for (let i = 0; i <= 8; i++) gold.addColorStop(i / 8, i % 2 ? "#fff1c4" : "#b98a3a");
  const trace = (dy: number) => {
    ctx.beginPath();
    for (let i = 0; i <= coins * 2; i++) ctx.lineTo(fall(v, (i / (coins * 2)) * v.w, 1), hemAt(v, i / (coins * 2)) + dy);
  };
  ctx.strokeStyle = gold;
  ctx.lineWidth = 7;
  trace(-3.5);
  ctx.stroke();
  ctx.lineWidth = 1.1;
  trace(-13);
  ctx.stroke();
  trace(-25);
  ctx.stroke();
  ctx.setLineDash([0.1, 7]);
  ctx.lineCap = "round";
  ctx.lineWidth = 2.6;
  trace(-19);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineCap = "butt";
  ctx.lineWidth = 1.1;

  const radius = (v.w / coins) * 0.53;
  for (let i = 0; i < coins; i++) {
    const u = (i + 0.5) / coins;
    const x = fall(v, u * v.w, 1);
    const y = hemAt(v, u);
    const swing = Math.sin(v.time * 1.9 + i * 0.9) * 1.4 + Math.sin(v.lift * 14 + i) * v.lift * (1 - v.lift) * 16;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI);
    ctx.moveTo(x, y + radius);
    ctx.lineTo(x + swing, y + radius + 7);
    ctx.stroke();
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.arc(x + swing, y + radius + 12, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,250,228,0.85)";
    ctx.beginPath();
    ctx.arc(x + swing - 1.4, y + radius + 10.6, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
}
