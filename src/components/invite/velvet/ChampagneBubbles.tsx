// Needs a canvas animation loop for the rising champagne bubbles
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface ChampagneBubblesProps {
  /** Flips to true when the curtain opens: bubbles surge like an uncorked bottle. */
  uncorked: boolean;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  v: number;
  phase: number;
  alpha: number;
}

export default function ChampagneBubbles({ uncorked }: ChampagneBubblesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boost = useRef(1);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (uncorked) boost.current = 9;
  }, [uncorked]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduced) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawn = (anywhere: boolean): Bubble => {
      const big = Math.random() < 0.12;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 20,
        r: big ? 5 + Math.random() * 7 : 0.8 + Math.random() * 2.4,
        v: 14 + Math.random() * 34,
        phase: Math.random() * Math.PI * 2,
        alpha: big ? 0.16 : 0.25 + Math.random() * 0.45,
      };
    };
    const bubbles = Array.from({ length: w < 640 ? 42 : 80 }, () => spawn(true));

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      boost.current += (1 - boost.current) * dt * 0.9;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.8;
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.y -= b.v * boost.current * dt;
        b.x += Math.sin(now / 900 + b.phase) * 0.22;
        if (b.y < -20) bubbles[i] = spawn(false);
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(243, 223, 175, ${b.alpha})`;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, Math.max(0.3, b.r * 0.22), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 246, 224, ${b.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    raf = requestAnimationFrame(frame);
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
