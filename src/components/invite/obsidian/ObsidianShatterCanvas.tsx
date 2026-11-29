// Needs a canvas render loop to crack and shatter the obsidian slab
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { drawObsidian } from "@/components/invite/obsidian/obsidianShatterRenderer";

interface ObsidianShatterCanvasProps {
  /** Flips to true when the ring is tapped: gold veins race out, then the slab bursts. */
  cracking: boolean;
}

export default function ObsidianShatterCanvas({ cracking }: ObsidianShatterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const crackedAt = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (cracking && crackedAt.current === null) crackedAt.current = performance.now();
  }, [cracking]);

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
      if (reduced) drawObsidian(ctx, w, h, 0, -1);
    };
    const frame = (now: number) => {
      const sinceCrack = crackedAt.current === null ? -1 : (now - crackedAt.current) / 1000;
      drawObsidian(ctx, w, h, now / 1000, sinceCrack);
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

  return <canvas ref={canvasRef} aria-hidden="true" className="og-slab" />;
}
