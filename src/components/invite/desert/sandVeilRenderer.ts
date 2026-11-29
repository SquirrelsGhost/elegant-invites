import { paintSandTexture } from "@/components/invite/desert/sandTexture";

/** Timing of the opening act, shared with the prelude. */
export const GUST_SECONDS = 0.8;
export const SWEEP_SECONDS = 2.8;

/** The wind lifts slightly as it crosses the screen. */
const TILT = -0.12;
const COS = Math.cos(TILT);
const SIN = Math.sin(TILT);
const BAND = 5;
const TONES = ["250, 240, 220", "228, 205, 166", "198, 166, 118"] as const;
const FADES = [0.85, 0.55, 0.25] as const;

interface Grain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  tone: number;
}

export interface SandVeil {
  resize: (w: number, h: number, dpr: number) => void;
  /** `sinceGust` is -1 while the sand rests, then seconds since the pearl was tapped. */
  draw: (ctx: CanvasRenderingContext2D, time: number, dt: number, sinceGust: number) => void;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** A sheet of rippled sand that a gust strips away in long ragged tongues, grain by grain. */
export function createSandVeil(): SandVeil {
  let w = 0;
  let h = 0;
  let span = 0;
  let texture: HTMLCanvasElement | null = null;
  const grains: Grain[] = [];

  function spawn(x: number, y: number, speed: number, life: number) {
    if (x < -30 || x > w + 30 || y < -30 || y > h + 30) return;
    const lift = (Math.random() - 0.5) * 0.3 * speed;
    grains.push({ x, y, vx: speed * COS, vy: speed * SIN + lift, age: 0, life, tone: Math.floor(Math.random() * TONES.length) });
  }

  function drawGrains(ctx: CanvasRenderingContext2D, dt: number) {
    for (let i = grains.length - 1; i >= 0; i--) {
      const g = grains[i];
      g.age += dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      if (g.age >= g.life || g.x > w + 40) grains.splice(i, 1);
    }
    ctx.lineWidth = 1.15;
    ctx.lineCap = "round";
    for (let tone = 0; tone < TONES.length; tone++) {
      for (let fade = 0; fade < FADES.length; fade++) {
        ctx.beginPath();
        for (const g of grains) {
          if (g.tone !== tone || Math.min(2, Math.floor((g.age / g.life) * 3)) !== fade) continue;
          ctx.moveTo(g.x, g.y);
          ctx.lineTo(g.x - g.vx * 0.013, g.y - g.vy * 0.013);
        }
        ctx.strokeStyle = `rgba(${TONES[tone]}, ${FADES[fade]})`;
        ctx.stroke();
      }
    }
  }

  function erode(ctx: CanvasRenderingContext2D, time: number, sweep: number) {
    const half = span / 2;
    const reach = span * 0.46;
    const feather = Math.max(70, span * 0.09);
    const lead = -half - reach + sweep * (span + reach + feather);
    const speed = Math.min(1.3, Math.max(0.6, w / 900));

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(TILT);
    ctx.globalCompositeOperation = "destination-out";
    const edge = ctx.createLinearGradient(0, 0, feather, 0);
    edge.addColorStop(0, "rgba(0, 0, 0, 1)");
    edge.addColorStop(1, "rgba(0, 0, 0, 0)");
    for (let v = -half; v < half; v += BAND) {
      const tongue =
        0.5 + 0.28 * Math.sin(v * 0.0061 + 1.3) + 0.14 * Math.sin(v * 0.023 + time * 1.1) + 0.08 * Math.sin(v * 0.071 - time * 2.3);
      const u = lead + reach * tongue;
      ctx.fillStyle = "#000";
      ctx.fillRect(-half, v, u - feather + half, BAND + 0.5);
      ctx.translate(u - feather, v);
      ctx.fillStyle = edge;
      ctx.fillRect(0, 0, feather, BAND + 0.5);
      ctx.translate(feather - u, -v);
      if (Math.random() < 0.2) {
        const gu = u - Math.random() * feather;
        spawn(w / 2 + gu * COS - v * SIN, h / 2 + gu * SIN + v * COS, (420 + Math.random() * 640) * speed, 0.45 + Math.random() * 0.6);
      }
    }
    // Dust cloud riding the front
    ctx.globalCompositeOperation = "source-over";
    const mid = lead + reach * 0.5;
    const haze = ctx.createLinearGradient(mid - span * 0.2, 0, mid + span * 0.32, 0);
    haze.addColorStop(0, "rgba(250, 232, 200, 0)");
    haze.addColorStop(0.45, `rgba(250, 232, 200, ${0.36 * Math.sin(Math.PI * sweep)})`);
    haze.addColorStop(1, "rgba(250, 232, 200, 0)");
    ctx.fillStyle = haze;
    ctx.fillRect(-half, -half, span, span);
    ctx.restore();
  }

  return {
    resize(width, height, dpr) {
      w = width;
      h = height;
      span = Math.hypot(w, h);
      texture = paintSandTexture(w, h, dpr);
    },
    draw(ctx, time, dt, sinceGust) {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      const sweep = sinceGust < GUST_SECONDS ? 0 : 1 - (1 - clamp01((sinceGust - GUST_SECONDS) / SWEEP_SECONDS)) ** 1.25;
      if (texture && sweep < 1) {
        ctx.drawImage(texture, 0, 0, w, h);
        // A soft band of light wandering over the sand
        const x = (((time * 0.045) % 1.7) - 0.35) * w;
        const light = ctx.createLinearGradient(x - w * 0.3, 0, x + w * 0.3, h * 0.3);
        light.addColorStop(0, "rgba(255, 252, 240, 0)");
        light.addColorStop(0.5, "rgba(255, 252, 240, 0.16)");
        light.addColorStop(1, "rgba(255, 252, 240, 0)");
        ctx.fillStyle = light;
        ctx.fillRect(0, 0, w, h);
      }
      // Grains skimming the surface: a few at rest, a rising flurry once the gust starts
      const gust = sinceGust < 0 ? 0 : clamp01(sinceGust / GUST_SECONDS);
      const flurry = sweep > 0 ? 0 : 0.5 + gust * 14;
      for (let i = 0; i < flurry; i++) {
        if (Math.random() > flurry - i) break;
        spawn(Math.random() * w * 1.1 - w * 0.1, Math.random() * h, 110 + Math.random() * 160 + gust * 520, 0.5 + Math.random() * 0.8);
      }
      if (sweep > 0 && sweep < 1) erode(ctx, time, sweep);
      drawGrains(ctx, dt);
    },
  };
}
