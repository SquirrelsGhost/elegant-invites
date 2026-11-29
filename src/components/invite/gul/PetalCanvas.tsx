// Needs a canvas animation loop for rose petals drifting down through the garden
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface PetalCanvasProps {
  /** Scatters a flurry of petals from the centre when it turns true. */
  burst: boolean;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  spin: number;
  angle: number;
  phase: number;
  tone: number;
  loose: boolean;
}

const TONES = ["232, 160, 170", "214, 112, 134", "245, 200, 200", "190, 80, 108"] as const;

/** Rose petals: a few drift down all the time, and a flurry flies out when the rose opens. */
export default function PetalCanvas({ burst }: PetalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!burst || reduced) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 54; i++) {
      const dir = Math.random() * Math.PI * 2;
      const speed = 120 + Math.random() * 420;
      petalsRef.current.push({
        x: w / 2,
        y: h / 2,
        vx: Math.cos(dir) * speed,
        vy: Math.sin(dir) * speed - 80,
        size: 8 + Math.random() * 12,
        spin: (Math.random() - 0.5) * 5,
        angle: Math.random() * 6.3,
        phase: Math.random() * 6.3,
        tone: i % TONES.length,
        loose: true,
      });
    }
  }, [burst, reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const drifting = Array.from({ length: Math.round((w * h) / 52000) + 7 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: 0,
        vy: 16 + Math.random() * 26,
        size: 6 + Math.random() * 9,
        spin: (Math.random() - 0.5) * 1.6,
        angle: Math.random() * 6.3,
        phase: Math.random() * 6.3,
        tone: i % TONES.length,
        loose: false,
      }));
      petalsRef.current = [...drifting, ...petalsRef.current.filter((p) => p.loose)];
      draw(0, 0);
    };
    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      petalsRef.current = petalsRef.current.filter((p) => !p.loose || p.y < h + 30);
      for (const p of petalsRef.current) {
        if (p.loose) {
          p.vx *= 1 - 1.6 * dt;
          p.vy = p.vy * (1 - 1.6 * dt) + 150 * dt;
        }
        p.x += (p.vx + Math.sin(time * 0.9 + p.phase) * 16) * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;
        if (!p.loose && p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        const tilt = 0.45 + 0.55 * Math.abs(Math.sin(time * 1.3 + p.phase));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, tilt);
        ctx.beginPath();
        ctx.moveTo(0, p.size * 0.5);
        ctx.bezierCurveTo(-p.size * 0.75, 0, -p.size * 0.45, -p.size * 0.6, 0, -p.size * 0.42);
        ctx.bezierCurveTo(p.size * 0.45, -p.size * 0.6, p.size * 0.75, 0, 0, p.size * 0.5);
        ctx.fillStyle = `rgba(${TONES[p.tone]}, ${p.loose ? 0.9 : 0.62})`;
        ctx.fill();
        ctx.restore();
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

  return <canvas ref={canvasRef} aria-hidden="true" className="vc-bubbles gb-petals" />;
}
