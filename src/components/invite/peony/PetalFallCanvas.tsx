// Needs a canvas render loop to let petals drift down across the invitation
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface PetalFallCanvasProps {
  /** Petals start to fall once the sheet has been painted. */
  active: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  fall: number;
  sway: number;
  phase: number;
  spin: number;
  angle: number;
  tint: string;
}

const TINTS = ["rgba(240, 190, 198, 0.75)", "rgba(226, 150, 166, 0.65)", "rgba(246, 212, 204, 0.8)", "rgba(214, 128, 148, 0.5)"] as const;
const COUNT = 16;

export default function PetalFallCanvas({ active }: PetalFallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduced || !active) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;
    const petals: Petal[] = [];
    const spawn = (anywhere: boolean): Petal => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h * 0.6 - h * 0.7 : -30,
      size: 7 + Math.random() * 9,
      fall: 22 + Math.random() * 30,
      sway: 14 + Math.random() * 26,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 1.6,
      angle: Math.random() * Math.PI * 2,
      tint: TINTS[Math.floor(Math.random() * TINTS.length)],
    });
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const scrolled = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      petals.forEach((petal, i) => {
        petal.y += petal.fall * dt - scrolled * 0.35;
        petal.angle += petal.spin * dt;
        if (petal.y > h + 30 || petal.y < -h) petals[i] = spawn(false);
        const x = petal.x + Math.sin(now / 1000 + petal.phase) * petal.sway;
        ctx.save();
        ctx.translate(x, petal.y);
        ctx.rotate(petal.angle);
        ctx.scale(Math.cos(now / 900 + petal.phase) * 0.5 + 0.6, 1);
        ctx.fillStyle = petal.tint;
        ctx.beginPath();
        ctx.moveTo(0, -petal.size);
        ctx.bezierCurveTo(petal.size * 0.9, -petal.size * 0.6, petal.size * 0.7, petal.size * 0.7, 0, petal.size);
        ctx.bezierCurveTo(-petal.size * 0.7, petal.size * 0.7, -petal.size * 0.9, -petal.size * 0.6, 0, -petal.size);
        ctx.fill();
        ctx.restore();
      });
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        lastScroll = window.scrollY;
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    for (let i = 0; i < COUNT; i++) petals.push(spawn(true));
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      ctx.clearRect(0, 0, w, h);
    };
  }, [reduced, active]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pa-petals" />;
}
