import { drawFarFrame } from "@/components/invite/atelier/galleryFrame";

/**
 * A white-cube gallery in one-point perspective, drawn in hairlines.
 * `sinceEnter` is seconds since the guest tapped (negative while waiting): the camera then
 * walks down the room until the framed piece on the far wall fills the whole screen.
 */
export const ENTER_SECONDS = 3;
const FAR_START = 3.2;
const NEAR_CLIP = 0.12;
const INK = "18,18,18";

export interface RoomView {
  /** Scale of the far wall relative to the screen (1 = far wall fills the screen). */
  scale: number;
  /** Vanishing point in pixels. */
  vx: number;
  vy: number;
  /** 0 → 1 while the last stretch of the walk whites out. */
  fade: number;
}

interface WallPiece {
  side: -1 | 1;
  d0: number;
  d1: number;
  art: "block" | "line" | "square";
}

const PIECES: readonly WallPiece[] = [
  { side: -1, d0: 0.45, d1: 1.05, art: "block" },
  { side: 1, d0: 1.25, d1: 1.85, art: "square" },
  { side: -1, d0: 2.05, d1: 2.6, art: "line" },
  { side: 1, d0: 2.45, d1: 2.95, art: "block" },
];

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Half-size of the far-wall frame in room units (room is 2 units wide). */
export function frameHalf(w: number, h: number): { fw: number; fh: number } {
  const aspect = h / w;
  const fw = Math.min(0.62, aspect * 0.62);
  return { fw, fh: Math.min(fw * 1.22, aspect * 0.74) };
}

export function drawGalleryRoom(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, sinceEnter: number, mx: number, my: number): RoomView {
  const a = h / w;
  const f = w / 2;
  const { fw, fh } = frameHalf(w, h);
  const p = clamp(sinceEnter / ENTER_SECONDS);
  const e = ease(p);
  const endScale = Math.max(1 / fw, a / fh) * 1.1;
  let scale = (1 / FAR_START) * (endScale * FAR_START) ** e;
  if (sinceEnter < 0) scale *= 1 + 0.012 * Math.sin(time * 0.6);
  const rel = 1 / scale;
  const still = 1 - e;
  const vx = w / 2 + (mx - 0.5) * w * 0.06 * still;
  const vy = h / 2 + (my - 0.5) * h * 0.05 * still;
  const fade = clamp((p - 0.7) / 0.22);
  const at = (x: number, y: number, d: number): [number, number] => {
    const k = f / Math.max(rel - d, NEAR_CLIP * 0.5);
    return [vx + x * k, vy + y * k];
  };
  const quad = (pts: [number, number][], fill: string | null, stroke: string | null) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };
  const near = rel - NEAR_CLIP * 0.5;

  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 1;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  quad([at(-1, -a, 0), at(1, -a, 0), at(1, -a, near), at(-1, -a, near)], "#fbfaf8", null);
  quad([at(-1, a, 0), at(1, a, 0), at(1, a, near), at(-1, a, near)], "#eceae5", null);
  quad([at(-1, -a, 0), at(-1, a, 0), at(-1, a, near), at(-1, -a, near)], "#f3f1ed", null);
  quad([at(1, -a, 0), at(1, a, 0), at(1, a, near), at(1, -a, near)], "#f7f5f2", null);

  ctx.strokeStyle = `rgba(${INK},0.14)`;
  ctx.beginPath();
  for (let d = 0.4; d < FAR_START + 0.5; d += 0.4) {
    if (rel - d < NEAR_CLIP) break;
    const [x0, y0] = at(-1, a, d);
    const [x1] = at(1, a, d);
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y0);
  }
  for (const x of [-0.5, 0, 0.5]) {
    ctx.moveTo(...at(x, a, 0));
    ctx.lineTo(...at(x, a, near));
    ctx.moveTo(...at(x * 0.66, -a, 0));
    ctx.lineTo(...at(x * 0.66, -a, near));
  }
  ctx.stroke();

  for (let d = 0.5; d < FAR_START; d += 1) {
    if (rel - d - 0.4 < NEAR_CLIP) break;
    quad([at(-0.33, -a, d), at(0.33, -a, d), at(0.33, -a, d + 0.4), at(-0.33, -a, d + 0.4)], "#ffffff", `rgba(${INK},0.22)`);
  }

  for (const piece of PIECES) {
    if (rel - piece.d0 < NEAR_CLIP * 2) continue;
    const d1 = Math.min(piece.d1, rel - NEAR_CLIP);
    const x = piece.side;
    quad([at(x, -0.42, piece.d0), at(x, -0.42, d1), at(x, 0.3, d1), at(x, 0.3, piece.d0)], "#ffffff", `rgba(${INK},0.75)`);
    if (d1 < piece.d1) continue;
    const m0 = piece.d0 + 0.16;
    const m1 = piece.d1 - 0.16;
    if (piece.art === "block") quad([at(x, -0.24, m0), at(x, -0.24, m1), at(x, 0.12, m1), at(x, 0.12, m0)], `rgba(${INK},0.92)`, null);
    else if (piece.art === "square") quad([at(x, -0.2, m0 + 0.04), at(x, -0.2, m1 - 0.04), at(x, 0.06, m1 - 0.04), at(x, 0.06, m0 + 0.04)], "#736b62", null);
    else quad([at(x, -0.06, m0), at(x, -0.06, m1), at(x, -0.05, m1), at(x, -0.05, m0)], null, `rgba(${INK},0.9)`);
  }

  ctx.strokeStyle = `rgba(${INK},0.5)`;
  ctx.beginPath();
  for (const [x, y] of [[-1, -a], [1, -a], [1, a], [-1, a]] as const) {
    ctx.moveTo(...at(x, y, 0));
    ctx.lineTo(...at(x, y, near));
  }
  ctx.stroke();
  quad([at(-1, -a, 0), at(1, -a, 0), at(1, a, 0), at(-1, a, 0)], "#ffffff", `rgba(${INK},0.5)`);

  drawFarFrame(ctx, vx, vy, fw * f * scale, fh * f * scale, scale, sinceEnter < 0 ? time : null);
  return { scale, vx, vy, fade };
}
