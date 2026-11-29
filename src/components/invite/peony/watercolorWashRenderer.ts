/** Timing of the opening act, shared with the prelude. */
export const PAINT_SECONDS = 1.9;
export const FLOOD_SECONDS = 1.6;

const TAU = Math.PI * 2;
const EDGE_POINTS = 40;
const TINTS = ["236, 170, 182", "223, 138, 156", "245, 196, 170", "168, 191, 164", "214, 180, 206", "245, 205, 210"] as const;
/** The blush the whole sheet ends in; matches the wash at the top of the hero. */
const FLOOD_TINT = "246, 220, 216";

interface Bloom {
  x: number;
  y: number;
  radius: number;
  tint: string;
  alpha: number;
  start: number;
  grow: number;
  edge: number[];
  /** The final wash covers what lies beneath instead of darkening it. */
  opaque?: boolean;
}

export interface WatercolorWash {
  resize: (w: number, h: number) => void;
  /** `sincePaint` is -1 while the sheet is dry, then seconds since the first drop. */
  draw: (ctx: CanvasRenderingContext2D, sincePaint: number) => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** An uneven outline: paint creeps further along some paper fibres than others. */
function raggedEdge(): number[] {
  const a = Math.random() * TAU;
  const b = Math.random() * TAU;
  return Array.from({ length: EDGE_POINTS }, (_, i) => {
    const t = (i / EDGE_POINTS) * TAU;
    return 1 + 0.1 * Math.sin(t * 3 + a) + 0.06 * Math.sin(t * 7 + b) + (Math.random() - 0.5) * 0.05;
  });
}

function trace(ctx: CanvasRenderingContext2D, bloom: Bloom, radius: number) {
  ctx.beginPath();
  for (let i = 0; i <= EDGE_POINTS; i++) {
    const t = (i / EDGE_POINTS) * TAU;
    const r = radius * bloom.edge[i % EDGE_POINTS];
    const px = bloom.x + Math.cos(t) * r;
    const py = bloom.y + Math.sin(t) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/** Wet-in-wet watercolour: drops bloom around the sketch, then a blush wash floods the whole sheet. */
export function createWatercolorWash(): WatercolorWash {
  let w = 0;
  let h = 0;
  let blooms: Bloom[] = [];

  function resize(width: number, height: number) {
    w = width;
    h = height;
    const reach = Math.min(w, h) * 0.5;
    const far = Math.hypot(w, h);
    blooms = [];
    for (let i = 0; i < 18; i++) {
      const angle = Math.random() * TAU;
      const dist = Math.sqrt(Math.random()) * reach;
      blooms.push({
        x: w / 2 + Math.cos(angle) * dist,
        y: h / 2 + Math.sin(angle) * dist * 1.15,
        radius: reach * (0.28 + Math.random() * 0.42),
        tint: TINTS[i % TINTS.length],
        alpha: 0.16 + Math.random() * 0.16,
        start: (i / 18) * 1.1,
        grow: 1.5,
        edge: raggedEdge(),
      });
    }
    const corners = [
      [0.5, 0.5],
      [0.1, 0.12],
      [0.92, 0.2],
      [0.08, 0.86],
      [0.9, 0.9],
      [0.5, 0.02],
      [0.5, 0.98],
    ];
    corners.forEach(([fx, fy], i) =>
      blooms.push({ x: w * fx, y: h * fy, radius: far * 0.62, tint: FLOOD_TINT, alpha: 0.82, start: PAINT_SECONDS + i * 0.07, grow: FLOOD_SECONDS - 0.5, edge: raggedEdge(), opaque: true }),
    );
  }

  function draw(ctx: CanvasRenderingContext2D, sincePaint: number) {
    ctx.clearRect(0, 0, w, h);
    if (sincePaint < 0) return;
    for (const bloom of blooms) {
      const t = clamp01((sincePaint - bloom.start) / bloom.grow);
      if (t <= 0) continue;
      ctx.globalCompositeOperation = bloom.opaque ? "source-over" : "multiply";
      const radius = bloom.radius * easeOut(t);
      const settle = Math.min(1, t * 3);
      const paint = ctx.createRadialGradient(bloom.x, bloom.y, 0, bloom.x, bloom.y, radius * 1.12);
      paint.addColorStop(0, `rgba(${bloom.tint}, ${(bloom.alpha * 0.7 * settle).toFixed(3)})`);
      paint.addColorStop(0.75, `rgba(${bloom.tint}, ${(bloom.alpha * 0.8 * settle).toFixed(3)})`);
      paint.addColorStop(1, `rgba(${bloom.tint}, ${(bloom.alpha * settle).toFixed(3)})`);
      ctx.fillStyle = paint;
      trace(ctx, bloom, radius);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    const sealed = clamp01((sincePaint - PAINT_SECONDS - FLOOD_SECONDS + 0.6) / 0.6);
    if (sealed > 0) {
      ctx.fillStyle = `rgba(${FLOOD_TINT}, ${sealed.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  return { resize, draw };
}
