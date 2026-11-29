// Needs a canvas animation loop to let the henna stain creep across the page
"use client";

import { useEffect, useRef } from "react";
import { buildBleedField, paintBleed } from "@/components/invite/henna/inkBleed";

interface InkBleedCanvasProps {
  active: boolean;
  seconds: number;
}

const CELL = 4;

/** The henna stain: spreads from the centre in a ragged, organic front until it covers the screen. */
export default function InkBleedCanvas({ active, seconds }: InkBleedCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !active) return;
    const cols = Math.ceil(window.innerWidth / CELL);
    const rows = Math.ceil(window.innerHeight / CELL);
    canvas.width = cols;
    canvas.height = rows;
    const field = buildBleedField(cols, rows);
    const image = ctx.createImageData(cols, rows);
    const start = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / (seconds * 1000));
      paintBleed(image, field, t * t * (3 - 2 * t));
      ctx.putImageData(image, 0, 0);
      if (t < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active, seconds]);

  return <canvas ref={canvasRef} aria-hidden="true" className="th-bleed" />;
}
