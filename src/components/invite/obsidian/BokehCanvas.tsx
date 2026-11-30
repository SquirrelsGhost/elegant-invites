// Needs a canvas animation loop for out-of-focus city lights and falling gold dust
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Light {
  x: number;
  y: number;
  r: number;
  phase: number;
  drift: number;
  tone: string;
  dust: boolean;
}

const TONES = ["226, 186, 110", "246, 230, 189", "201, 150, 84", "255, 244, 220"] as const;
const SPRITE_SIZE = 128;

function createBokehSprites(): HTMLCanvasElement[] {
  return TONES.map((tone) => {
    const sprite = document.createElement("canvas");
    sprite.width = SPRITE_SIZE;
    sprite.height = SPRITE_SIZE;
    const sctx = sprite.getContext("2d");
    if (sctx) {
      const half = SPRITE_SIZE / 2;
      const disc = sctx.createRadialGradient(half, half, 0, half, half, half);
      disc.addColorStop(0, `rgba(${tone}, 1)`);
      disc.addColorStop(0.72, `rgba(${tone}, 0.85)`);
      disc.addColorStop(1, `rgba(${tone}, 0)`);
      sctx.fillStyle = disc;
      sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
    }
    return sprite;
  });
}

/** The city from a rooftop at night: soft bokeh discs low on the horizon, fine gold dust in the air. */
export default function BokehCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let lights: Light[] = [];
    const sprites = createBokehSprites();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const discs = Math.round(w / 34) + 8;
      lights = Array.from({ length: discs + Math.round((w * h) / 22000) }, (_, i) => {
        const dust = i >= discs;
        return {
          x: Math.random() * w,
          y: dust ? Math.random() * h : h * (0.68 + Math.random() ** 0.8 * 0.36),
          r: dust ? 0.5 + Math.random() * 1.2 : 10 + Math.random() * Math.min(54, w * 0.07),
          phase: Math.random() * Math.PI * 2,
          drift: dust ? 6 + Math.random() * 12 : (Math.random() - 0.5) * 5,
          tone: String(i % TONES.length),
          dust,
        };
      });
      draw(0, 0);
    };
    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const l of lights) {
        const pulse = 0.55 + 0.45 * Math.sin(time * (l.dust ? 1.6 : 0.5) + l.phase);
        if (l.dust) {
          l.y += l.drift * dt;
          l.x += Math.sin(time * 0.5 + l.phase) * 0.12;
          if (l.y > h + 4) l.y = -4;
          ctx.beginPath();
          ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${TONES[Number(l.tone)]}, ${0.25 + pulse * 0.55})`;
          ctx.fill();
          continue;
        }
        l.x += l.drift * dt;
        if (l.x < -l.r) l.x = w + l.r;
        if (l.x > w + l.r) l.x = -l.r;
        ctx.globalAlpha = 0.04 + pulse * 0.07;
        ctx.drawImage(sprites[Number(l.tone)], l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
      }
      ctx.globalAlpha = 1;
    };

    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(now / 1000, dt);
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    if (!reduced) raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className="vc-bubbles" />;
}
