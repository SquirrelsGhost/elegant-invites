/** Geometry for the obsidian slab: a jittered radial web of triangular shards and the cracks between them. */

export interface Shard {
  pts: readonly (readonly [number, number])[];
  cx: number;
  cy: number;
  /** Distance of the centroid from the impact point, as a fraction of the reach. */
  dist: number;
  spin: number;
  tint: number;
}

export interface Crack {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  /** Distances of both ends from the impact point, near end first. */
  near: number;
  far: number;
}

export interface Slab {
  w: number;
  h: number;
  reach: number;
  shards: Shard[];
  cracks: Crack[];
}

const RINGS = [0, 0.15, 0.36, 0.66, 1.14];

function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildSlab(w: number, h: number): Slab {
  const rand = seeded(20271016);
  const cx = w / 2;
  const cy = h / 2;
  const reach = Math.hypot(w, h) / 2;
  const rays = w < 640 ? 10 : 13;
  const angles = Array.from({ length: rays }, (_, i) => ((i + (rand() - 0.5) * 0.5) * Math.PI * 2) / rays);
  const grid = RINGS.map((ring, k) =>
    angles.map((angle): [number, number] => {
      if (k === 0) return [cx, cy];
      const r = ring * reach * (0.86 + rand() * 0.28);
      const a = angle + (rand() - 0.5) * (k < 4 ? 0.24 : 0.08);
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    }),
  );

  const shards: Shard[] = [];
  const cracks = new Map<string, Crack>();
  const addCrack = (a: readonly [number, number], b: readonly [number, number]) => {
    const key = [a, b].map(([x, y]) => `${Math.round(x)},${Math.round(y)}`).sort().join("|");
    if (cracks.has(key)) return;
    const da = Math.hypot(a[0] - cx, a[1] - cy);
    const db = Math.hypot(b[0] - cx, b[1] - cy);
    const [p, q, near, far] = da <= db ? [a, b, da, db] : [b, a, db, da];
    const length = Math.hypot(a[0] - b[0], a[1] - b[1]);
    cracks.set(key, { ax: p[0], ay: p[1], bx: q[0], by: q[1], near, far: Math.max(far, near + length * 0.6) });
  };
  const addShard = (pts: readonly (readonly [number, number])[]) => {
    const mx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3;
    const my = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
    shards.push({ pts, cx: mx, cy: my, dist: Math.hypot(mx - cx, my - cy) / reach, spin: (rand() - 0.5) * 1.5, tint: rand() - 0.5 });
    pts.forEach((p, i) => addCrack(p, pts[(i + 1) % 3]));
  };

  for (let k = 0; k < RINGS.length - 1; k += 1) {
    for (let i = 0; i < rays; i += 1) {
      const j = (i + 1) % rays;
      const a = grid[k][i];
      const b = grid[k][j];
      const c = grid[k + 1][j];
      const d = grid[k + 1][i];
      if (k === 0) addShard([a, d, c]);
      else if (rand() < 0.5) {
        addShard([a, b, c]);
        addShard([a, c, d]);
      } else {
        addShard([a, b, d]);
        addShard([b, c, d]);
      }
    }
  }
  return { w, h, reach, shards, cracks: [...cracks.values()] };
}
