// Needs a canvas animation loop for the match strike and the living candle flame
"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import { drawCandle, IGNITE_SECONDS, STRIKE_SECONDS } from "@/components/invite/soiree/candleRenderer";

interface CandleCanvasProps {
  phase: "dark" | "strike" | "lit";
  /** Skip the ignition and burn at full light from the first frame. */
  steady?: boolean;
  /** Element that receives the current light level as the CSS variable `--lit`. */
  lightRef?: RefObject<HTMLElement | null>;
  className?: string;
}

const MATCH_LEAVES = 0.6;

export default function CandleCanvas({ phase, steady = false, lightRef, className }: CandleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const start = performance.now();
    const paint = (now: number) => {
      const t = (now - start) / 1000;
      const settled = steady || Boolean(reduced);
      const leaving = phase === "lit" && !settled && t < MATCH_LEAVES ? 1 + t / MATCH_LEAVES : -1;
      const strike = phase === "strike" && !settled ? Math.min(1, t / STRIKE_SECONDS) : leaving;
      const rise = Math.min(1, t / IGNITE_SECONDS);
      const light = phase === "lit" ? (settled ? 1 : 1 - (1 - rise) ** 3 + 0.35 * Math.sin(rise * Math.PI) * (1 - rise)) : 0;
      drawCandle(ctx, w, h, settled && reduced ? 0.4 : now / 1000, light, strike);
      lightRef?.current?.style.setProperty("--lit", Math.min(1, light).toFixed(3));
    };
    const frame = (now: number) => {
      paint(now);
      raf = requestAnimationFrame(frame);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden && !reduced) raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.getBoundingClientRect();
      w = box.width;
      h = box.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(performance.now());
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });

    resize();
    run();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
    };
  }, [phase, steady, reduced, lightRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
