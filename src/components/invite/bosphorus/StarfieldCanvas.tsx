// Needs a canvas animation loop for the twinkling night sky and drifting gold embers
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  gold: boolean;
  rise: number;
}

/** Night over the Bosphorus: still stars that twinkle, plus a few gold embers drifting upward. */
export default function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let stars: Star[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((w * h) / 5200) }, (_, i) => {
        const gold = i % 6 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: gold ? 0.9 + Math.random() * 1.3 : 0.35 + Math.random() * 0.95,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 1.6,
          gold,
          rise: gold ? 5 + Math.random() * 12 : 0,
        };
      });
      draw(0, 0);
    };
    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (s.rise) {
          s.y -= s.rise * dt;
          s.x += Math.sin(time * 0.6 + s.phase) * 0.12;
          if (s.y < -6) s.y = h + 6;
        }
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold ? `rgba(240, 208, 140, ${twinkle * 0.85})` : `rgba(226, 240, 236, ${twinkle * 0.7})`;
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
