// Needs a canvas animation loop for the gold thread glints drifting through the room
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Glint {
  x: number;
  y: number;
  r: number;
  phase: number;
  drift: number;
  star: boolean;
}

/** "Sim": loose flecks of gold thread that hang in the air and catch the light now and then. */
export default function SimCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let glints: Glint[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      glints = Array.from({ length: Math.round((w * h) / 11000) + 12 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.5 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        drift: 4 + Math.random() * 9,
        star: i % 7 === 0,
      }));
      draw(0, 0);
    };
    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const g of glints) {
        g.y -= g.drift * dt;
        g.x += Math.sin(time * 0.5 + g.phase) * 0.18;
        if (g.y < -8) {
          g.y = h + 8;
          g.x = Math.random() * w;
        }
        const shine = Math.max(0, Math.sin(time * (g.star ? 0.9 : 1.7) + g.phase)) ** (g.star ? 6 : 2);
        ctx.fillStyle = `rgba(250, 226, 170, ${0.12 + 0.7 * shine})`;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();
        if (!g.star || shine < 0.05) continue;
        const arm = 5 + 9 * shine;
        ctx.strokeStyle = `rgba(255, 240, 200, ${0.75 * shine})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(g.x - arm, g.y);
        ctx.lineTo(g.x + arm, g.y);
        ctx.moveTo(g.x, g.y - arm);
        ctx.lineTo(g.x, g.y + arm);
        ctx.stroke();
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
