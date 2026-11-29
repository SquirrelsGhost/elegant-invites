// Needs a canvas render loop to let the watercolour bloom and flood the sheet
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { createWatercolorWash } from "@/components/invite/peony/watercolorWashRenderer";

interface WatercolorWashCanvasProps {
  /** Flips to true when the sketch is tapped: the first drop falls. */
  painting: boolean;
}

export default function WatercolorWashCanvas({ painting }: WatercolorWashCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paintedAt = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (painting && paintedAt.current === null) paintedAt.current = performance.now();
  }, [painting]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduced) return;

    const wash = createWatercolorWash();
    let raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wash.resize(w, h);
    };
    const frame = (now: number) => {
      wash.draw(ctx, paintedAt.current === null ? -1 : (now - paintedAt.current) / 1000);
      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pa-wash" />;
}
