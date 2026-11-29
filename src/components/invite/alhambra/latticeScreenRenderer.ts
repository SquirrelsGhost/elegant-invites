/** Seconds the carved screen needs to dissolve once the seal has turned. */
export const OPEN_SECONDS = 2.7;

const TAU = Math.PI * 2;
/** Inner-vertex ratio of an eight-point star made of two overlapping squares. */
const KHATAM = 0.7654;

interface Hole {
  x: number;
  y: number;
  r: number;
  points: 2 | 4 | 8;
  /** Resting angle and the direction it turns in while opening. */
  turn: number;
  spin: 1 | -1;
  /** 0 at the seal, 1 in the farthest corner: the screen opens from the middle outwards. */
  reach: number;
}

export interface LatticeScreen {
  resize: (w: number, h: number) => void;
  /** `sinceOpen` is -1 while the screen is closed, then seconds since it started to open. */
  draw: (ctx: CanvasRenderingContext2D, time: number, sinceOpen: number) => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function star(ctx: CanvasRenderingContext2D, hole: Hole, open: number) {
  const scale = 1 + open * 3.1;
  const turn = hole.turn + hole.spin * open * (Math.PI / 4);
  const count = hole.points * 2;
  const inner = hole.points === 8 ? KHATAM : hole.points === 4 ? 0.42 : 0.5;
  for (let i = 0; i < count; i++) {
    const radius = hole.r * scale * (i % 2 === 0 ? 1 : inner);
    const angle = turn + (i / count) * TAU;
    const px = hole.x + Math.cos(angle) * radius;
    const py = hole.y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/** A mashrabiya of eight-point stars in midnight lacquer with gilded edges; every opening turns and widens until the wall is gone. */
export function createLatticeScreen(): LatticeScreen {
  let w = 0;
  let h = 0;
  let holes: Hole[] = [];

  function resize(width: number, height: number) {
    w = width;
    h = height;
    const cell = Math.min(118, Math.max(54, Math.min(w, h) / 6.2));
    const cols = Math.ceil(w / cell / 2) + 1;
    const rows = Math.ceil(h / cell / 2) + 1;
    const far = Math.hypot(w / 2, h / 2);
    holes = [];
    for (let j = -rows; j <= rows; j++) {
      for (let i = -cols; i <= cols; i++) {
        const x = w / 2 + i * cell;
        const y = h / 2 + j * cell;
        const add = (hx: number, hy: number, r: number, points: Hole["points"], turn: number, spin: Hole["spin"]) =>
          holes.push({ x: hx, y: hy, r, points, turn, spin, reach: clamp01(Math.hypot(hx - w / 2, hy - h / 2) / far) });
        add(x, y, cell * 0.31, 8, 0, 1);
        add(x + cell / 2, y + cell / 2, cell * 0.25, 4, Math.PI / 4, -1);
        add(x + cell / 2, y, cell * 0.09, 2, Math.PI / 2, 1);
        add(x, y + cell / 2, cell * 0.09, 2, 0, 1);
      }
    }
  }

  function draw(ctx: CanvasRenderingContext2D, time: number, sinceOpen: number) {
    ctx.clearRect(0, 0, w, h);
    const leaving = sinceOpen < 0 ? 0 : clamp01((sinceOpen - (OPEN_SECONDS - 0.7)) / 0.7);
    if (leaving >= 1) return;

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1 - leaving;
    const lacquer = ctx.createLinearGradient(0, 0, w * 0.4, h);
    lacquer.addColorStop(0, "#14265c");
    lacquer.addColorStop(0.5, "#0c1838");
    lacquer.addColorStop(1, "#091129");
    ctx.fillStyle = lacquer;
    ctx.fillRect(0, 0, w, h);

    const opened = (hole: Hole) => (sinceOpen < 0 ? 0 : ease(clamp01((sinceOpen - hole.reach * 1.15) / 1.25)));

    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    for (const hole of holes) {
      const open = opened(hole);
      if (open >= 0.98) continue;
      const glint = 0.62 + 0.3 * Math.sin(time * 0.9 - hole.reach * 9);
      ctx.strokeStyle = `rgba(232, 196, 128, ${(glint * (1 - open)).toFixed(3)})`;
      ctx.beginPath();
      star(ctx, hole, open);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    for (const hole of holes) {
      star(ctx, hole, opened(hole));
    }
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
  }

  return { resize, draw };
}
