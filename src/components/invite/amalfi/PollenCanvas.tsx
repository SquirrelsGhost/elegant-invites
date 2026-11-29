// Needs a canvas animation loop for drifting sun motes and falling leaves
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Mote {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
  leaf: boolean;
  spin: number;
  tone: number;
}

const LEAF_TONES = ["90, 116, 82", "127, 154, 108", "72, 96, 63"] as const;

/** Mediterranean air: warm light motes float upward while a few olive leaves tumble down. */
export default function PollenCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let motes: Mote[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = Array.from({ length: Math.round((w * h) / 16000) + 10 }, (_, i) => {
        const leaf = i % 5 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          size: leaf ? 7 + Math.random() * 7 : 0.8 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
          speed: leaf ? 14 + Math.random() * 16 : -(4 + Math.random() * 9),
          leaf,
          spin: 0.4 + Math.random() * 0.9,
          tone: i % LEAF_TONES.length,
        };
      });
      draw(0, 0);
    };
    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y += m.speed * dt;
        m.x += Math.sin(time * 0.5 + m.phase) * (m.leaf ? 0.55 : 0.15);
        if (m.y > h + 20) m.y = -20;
        if (m.y < -20) m.y = h + 20;
        if (m.leaf) {
          ctx.save();
          ctx.translate(m.x, m.y);
          ctx.rotate(time * m.spin + m.phase);
          ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(time * m.spin * 0.8 + m.phase)));
          ctx.beginPath();
          ctx.moveTo(-m.size, 0);
          ctx.quadraticCurveTo(0, -m.size * 0.55, m.size, 0);
          ctx.quadraticCurveTo(0, m.size * 0.55, -m.size, 0);
          ctx.fillStyle = `rgba(${LEAF_TONES[m.tone]}, 0.55)`;
          ctx.fill();
          ctx.restore();
        } else {
          const glow = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(time * 1.3 + m.phase));
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(236, 196, 84, ${glow * 0.7})`;
          ctx.fill();
        }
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
