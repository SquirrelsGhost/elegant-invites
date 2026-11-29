/** Smooth value noise on a coarse lattice, 0..1. */
function makeNoise(cols: number, rows: number, cell: number): (x: number, y: number) => number {
  const gw = Math.ceil(cols / cell) + 2;
  const gh = Math.ceil(rows / cell) + 2;
  const lattice = Float32Array.from({ length: gw * gh }, () => Math.random());
  const smooth = (t: number) => t * t * (3 - 2 * t);
  return (x, y) => {
    const gx = x / cell;
    const gy = y / cell;
    const x0 = Math.floor(gx);
    const y0 = Math.floor(gy);
    const tx = smooth(gx - x0);
    const ty = smooth(gy - y0);
    const a = lattice[y0 * gw + x0];
    const b = lattice[y0 * gw + x0 + 1];
    const c = lattice[(y0 + 1) * gw + x0];
    const d = lattice[(y0 + 1) * gw + x0 + 1];
    return a + (b - a) * tx + (c - a + (a - b + d - c) * tx) * ty;
  };
}

/**
 * For every cell of a low-resolution grid: the moment (0..1) at which the stain reaches it.
 * Distance from the centre, pushed around by noise so the edge creeps like ink in paper.
 */
export function buildBleedField(cols: number, rows: number): Float32Array {
  const coarse = makeNoise(cols, rows, 26);
  const fine = makeNoise(cols, rows, 9);
  const field = new Float32Array(cols * rows);
  const reach = Math.hypot(cols / 2, rows / 2);
  let max = 0;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const distance = Math.hypot(x - cols / 2, y - rows / 2) / reach;
      const value = distance * 0.74 + coarse(x, y) * 0.2 + fine(x, y) * 0.06;
      field[y * cols + x] = value;
      if (value > max) max = value;
    }
  }
  for (let i = 0; i < field.length; i++) field[i] /= max;
  return field;
}

const STAIN = [180, 85, 47] as const;
const RIM = [116, 44, 20] as const;

/** Paints the stain at `progress` (0..1) into the image; a darker rim runs along the wet edge. */
export function paintBleed(image: ImageData, field: Float32Array, progress: number): void {
  const reach = progress * 1.12;
  const data = image.data;
  for (let i = 0; i < field.length; i++) {
    const depth = (reach - field[i]) / 0.035;
    const alpha = depth <= 0 ? 0 : depth >= 1 ? 1 : depth;
    const wet = depth > 0 && depth < 3 ? 1 - depth / 3 : 0;
    const o = i * 4;
    data[o] = STAIN[0] + (RIM[0] - STAIN[0]) * wet;
    data[o + 1] = STAIN[1] + (RIM[1] - STAIN[1]) * wet;
    data[o + 2] = STAIN[2] + (RIM[2] - STAIN[2]) * wet;
    data[o + 3] = alpha * 255;
  }
}
