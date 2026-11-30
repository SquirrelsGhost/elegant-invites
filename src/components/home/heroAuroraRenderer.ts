/** Canvas renderer for the hero: drifting gold motes with depth and a soft light that trails the pointer. */

interface Mote {
  x: number;
  y: number;
  radius: number;
  depth: number;
  drift: number;
  rise: number;
  phase: number;
}

export interface AuroraScene {
  resize: (width: number, height: number, dpr: number) => void;
  setPointer: (x: number, y: number) => void;
  setTint: (rgb: string, dark: boolean) => void;
  draw: (timeMs: number) => void;
}

const TAU = Math.PI * 2;
const MOTE_SPRITE_SIZE = 64;
const HALO_SPRITE_SIZE = 256;

function buildRadialSprite(size: number, stops: readonly [number, string][]): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext("2d");
  if (sctx) {
    const half = size / 2;
    const g = sctx.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) g.addColorStop(offset, color);
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, size, size);
  }
  return sprite;
}

function buildMoteSprite(rgb: string): HTMLCanvasElement {
  return buildRadialSprite(MOTE_SPRITE_SIZE, [
    [0, `rgba(${rgb}, 1)`],
    [0.28, `rgba(${rgb}, 0.45)`],
    [1, `rgba(${rgb}, 0)`],
  ]);
}

function buildHaloSprite(rgb: string, isDark: boolean): HTMLCanvasElement {
  return buildRadialSprite(HALO_SPRITE_SIZE, [
    [0, `rgba(${rgb}, ${isDark ? 0.2 : 0.26})`],
    [0.45, `rgba(${rgb}, ${isDark ? 0.06 : 0.09})`],
    [1, `rgba(${rgb}, 0)`],
  ]);
}

function seedMotes(width: number, height: number): Mote[] {
  const count = Math.round(Math.min(56, Math.max(22, (width * height) / 26000)));
  return Array.from({ length: count }, () => {
    const depth = 0.25 + Math.random() * 0.75;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.5 + depth * depth * 2.4,
      depth,
      drift: (Math.random() - 0.5) * 7,
      rise: 4 + depth * 11,
      phase: Math.random() * TAU,
    };
  });
}

export function createAuroraScene(canvas: HTMLCanvasElement): AuroraScene | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let motes: Mote[] = [];
  let tint = "201, 164, 97";
  let dark = false;
  let lastMs = 0;
  let moteSprite: HTMLCanvasElement | null = null;
  let haloSprite: HTMLCanvasElement | null = null;
  const pointer = { x: 0.72, y: 0.3 };
  const glow = { x: 0.72, y: 0.3 };

  const ensureSprites = () => {
    if (!moteSprite) moteSprite = buildMoteSprite(tint);
    if (!haloSprite) haloSprite = buildHaloSprite(tint, dark);
  };

  return {
    resize(nextWidth, nextHeight, dpr) {
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = seedMotes(width, height);
    },
    setPointer(x, y) {
      pointer.x = x;
      pointer.y = y;
    },
    setTint(rgb, isDark) {
      tint = rgb;
      dark = isDark;
      moteSprite = buildMoteSprite(rgb);
      haloSprite = buildHaloSprite(rgb, isDark);
    },
    draw(timeMs) {
      ensureSprites();
      const dt = lastMs ? Math.min(0.05, (timeMs - lastMs) / 1000) : 0;
      lastMs = timeMs;
      glow.x += (pointer.x - glow.x) * 0.045;
      glow.y += (pointer.y - glow.y) * 0.045;
      ctx.clearRect(0, 0, width, height);

      const gx = glow.x * width;
      const gy = glow.y * height;
      const haloR = Math.max(width, height) * 0.42;
      if (haloSprite) {
        ctx.drawImage(haloSprite, gx - haloR, gy - haloR, haloR * 2, haloR * 2);
      }

      const shiftX = (glow.x - 0.5) * -46;
      const shiftY = (glow.y - 0.5) * -30;
      for (const mote of motes) {
        mote.y -= mote.rise * dt;
        mote.x += (mote.drift + Math.sin(timeMs / 2600 + mote.phase) * 5) * dt;
        if (mote.y < -12) mote.y = height + 12;
        if (mote.x < -12) mote.x = width + 12;
        if (mote.x > width + 12) mote.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(timeMs / 900 + mote.phase * 3);
        const alpha = (dark ? 0.75 : 0.62) * mote.depth * twinkle;
        const px = mote.x + shiftX * mote.depth;
        const py = mote.y + shiftY * mote.depth;
        const bloom = mote.radius * 4;
        if (moteSprite) {
          ctx.globalAlpha = alpha;
          ctx.drawImage(moteSprite, px - bloom, py - bloom, bloom * 2, bloom * 2);
        }
      }
      ctx.globalAlpha = 1;
    },
  };
}
