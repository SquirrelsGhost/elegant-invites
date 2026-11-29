// Needs a canvas render loop to let the veil breathe and to lift it
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { drawKinaVeil } from "@/components/invite/kina/kinaVeilRenderer";

interface KinaVeilCanvasProps {
  /** Flips to true once the coin has turned: the veil is raised from the middle. */
  lifting: boolean;
}

export default function KinaVeilCanvas({ lifting }: KinaVeilCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const liftedAt = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (lifting && liftedAt.current === null) liftedAt.current = performance.now();
  }, [lifting]);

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
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) drawKinaVeil(ctx, w, h, 0, -1);
    };
    const frame = (now: number) => {
      const sinceLift = liftedAt.current === null ? -1 : (now - liftedAt.current) / 1000;
      drawKinaVeil(ctx, w, h, now / 1000, sinceLift);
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

  return <canvas ref={canvasRef} aria-hidden="true" className="sk-veil" />;
}
