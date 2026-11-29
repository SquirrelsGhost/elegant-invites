// Needs a canvas render loop to simulate the pleated velvet cloth
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { drawVelvetCurtain } from "@/components/invite/velvet/velvetCurtainRenderer";

interface VelvetCurtainCanvasProps {
  /** Flips to true when the seal releases: the cloth is drawn open along the rail. */
  opening: boolean;
}

export default function VelvetCurtainCanvas({ opening }: VelvetCurtainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const openedAt = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (opening && openedAt.current === null) openedAt.current = performance.now();
  }, [opening]);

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
      if (reduced) drawVelvetCurtain(ctx, w, h, 0, -1);
    };
    const frame = (now: number) => {
      const sinceOpen = openedAt.current === null ? -1 : (now - openedAt.current) / 1000;
      drawVelvetCurtain(ctx, w, h, now / 1000, sinceOpen);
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

  return <canvas ref={canvasRef} aria-hidden="true" className="vc-curtain-canvas" />;
}
