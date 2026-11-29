export interface StrandPearl {
  x: number;
  y: number;
  r: number;
  /** 0 for the centre pearl, 1 for the outermost pair. */
  rank: number;
}

/** The thread: a necklace hanging between two points of a 600 x 240 drawing. */
export const STRAND_PATH = "M14 22 Q300 216 586 22";

const START = { x: 14, y: 22 };
const SAG = { x: 300, y: 216 };
const END = { x: 586, y: 22 };
const SAMPLES = 480;
const round = (v: number) => Math.round(v * 100) / 100;

function pointAt(t: number) {
  const a = (1 - t) ** 2;
  const b = 2 * t * (1 - t);
  const c = t * t;
  return { x: a * START.x + b * SAG.x + c * END.x, y: a * START.y + b * SAG.y + c * END.y };
}

/** Graduated pearls laid along the thread so that neighbours just touch, largest in the middle. */
function layoutStrand(): StrandPearl[] {
  const lengths = [0];
  let previous = pointAt(0);
  for (let i = 1; i <= SAMPLES; i++) {
    const p = pointAt(i / SAMPLES);
    lengths.push(lengths[i - 1] + Math.hypot(p.x - previous.x, p.y - previous.y));
    previous = p;
  }
  const total = lengths[SAMPLES];
  const at = (distance: number) => {
    let i = 1;
    while (i < SAMPLES && lengths[i] < distance) i++;
    const local = (distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1);
    return pointAt((i - 1 + local) / SAMPLES);
  };

  const radii: number[] = [];
  for (let r = 12.5; r > 4.4; r -= 0.56) radii.push(r);
  const pearls: StrandPearl[] = [];
  let offset = 0;
  radii.forEach((r, k) => {
    if (k > 0) offset += radii[k - 1] + r + 0.8;
    const rank = k / (radii.length - 1);
    for (const side of k === 0 ? [0] : [-1, 1]) {
      const distance = total / 2 + side * offset;
      if (distance < r || distance > total - r) return;
      const p = at(distance);
      pearls.push({ x: round(p.x), y: round(p.y), r: round(r), rank });
    }
  });
  return pearls;
}

export const STRAND_PEARLS: readonly StrandPearl[] = layoutStrand();

/** Lowest point of the thread, where the drop pearl hangs. */
export const STRAND_CENTRE = { x: 300, y: round(pointAt(0.5).y) };
