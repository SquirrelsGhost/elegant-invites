// Needs a canvas render loop to let the wind strip the sand off the scene
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { createSandVeil } from "@/components/invite/desert/sandVeilRenderer";

interface SandVeilCanvasProps {
  /** Flips to true when the pearl is tapped: the wind rises, then carries the sand away. */
  stirring: boolean;
}

export default function SandVeilCanvas({ stirring }: SandVeilCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stirredAt = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stirring && stirredAt.current === null) stirredAt.current = performance.now();
  }, [stirring]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const veil = createSandVeil();
    let raf = 0;
    let last = performance.now();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      veil.resize(w, h, dpr);
      if (reduced) veil.draw(ctx, 0, 0, -1);
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      veil.draw(ctx, now / 1000, dt, stirredAt.current === null ? -1 : (now - stirredAt.current) / 1000);
      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduced) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className="dp-veil" />;
}
