// Needs a canvas animation loop for candle glow and the sparks that rise from it
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Ember {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  glow: boolean;
}

const GLOW_SPRITE_SIZE = 128;

function createGlowSprite(): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = GLOW_SPRITE_SIZE;
  sprite.height = GLOW_SPRITE_SIZE;
  const sctx = sprite.getContext("2d");
  if (sctx) {
    const half = GLOW_SPRITE_SIZE / 2;
    const disc = sctx.createRadialGradient(half, half, 0, half, half, half);
    disc.addColorStop(0, "rgba(255, 176, 96, 0.13)");
    disc.addColorStop(0.5, "rgba(214, 84, 60, 0.06)");
    disc.addColorStop(1, "rgba(214, 84, 60, 0)");
    sctx.fillStyle = disc;
    sctx.fillRect(0, 0, GLOW_SPRITE_SIZE, GLOW_SPRITE_SIZE);
  }
  return sprite;
}

/** A room lit only by candles: soft flames flicker low in the dark while fine gold sparks drift upwards. */
export default function KinaEmberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let embers: Ember[] = [];
    const glowSprite = createGlowSprite();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const glows = Math.round(w / 110) + 5;
      embers = Array.from({ length: glows + Math.round((w * h) / 16000) }, (_, i) => {
        const glow = i < glows;
        return {
          x: Math.random() * w,
          y: glow ? h * (0.78 + Math.random() * 0.3) : Math.random() * h,
          r: glow ? 60 + Math.random() * Math.min(150, w * 0.16) : 0.6 + Math.random() * 1.5,
          phase: Math.random() * Math.PI * 2,
          speed: glow ? 0 : 10 + Math.random() * 22,
          glow,
        };
      });
      draw(0, 0);
    };
    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const e of embers) {
        if (e.glow) {
          const flicker = 0.7 + 0.2 * Math.sin(time * 2.1 + e.phase) + 0.1 * Math.sin(time * 7.3 + e.phase * 3);
          ctx.globalAlpha = flicker;
          ctx.drawImage(glowSprite, e.x - e.r, e.y - e.r, e.r * 2, e.r * 2);
          ctx.globalAlpha = 1;
          continue;
        }
        e.y -= e.speed * dt;
        e.x += Math.sin(time * 0.8 + e.phase) * 0.25;
        if (e.y < -6) {
          e.y = h + 6;
          e.x = Math.random() * w;
        }
        const life = Math.min(1, e.y / (h * 0.5));
        const twinkle = 0.5 + 0.5 * Math.sin(time * 2.4 + e.phase);
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, ${190 + Math.round(40 * twinkle)}, 130, ${(0.2 + 0.6 * twinkle) * life})`;
        ctx.fill();
      }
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
