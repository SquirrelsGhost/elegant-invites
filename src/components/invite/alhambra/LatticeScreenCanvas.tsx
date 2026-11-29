// Needs a canvas render loop to turn and widen every opening of the carved screen
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { createLatticeScreen } from "@/components/invite/alhambra/latticeScreenRenderer";

interface LatticeScreenCanvasProps {
  /** Flips to true when the seal has turned: the screen then opens from the middle outwards. */
  opening: boolean;
}

export default function LatticeScreenCanvas({ opening }: LatticeScreenCanvasProps) {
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

    const screen = createLatticeScreen();
    let raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      screen.resize(w, h);
      if (reduced) screen.draw(ctx, 0, -1);
    };
    const frame = (now: number) => {
      screen.draw(ctx, now / 1000, openedAt.current === null ? -1 : (now - openedAt.current) / 1000);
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

  return <canvas ref={canvasRef} aria-hidden="true" className="as-lattice" />;
}
