// Needs a canvas animation loop for the stars and the sand drifting off the dunes
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion, type MotionValue } from "framer-motion";
import { createDesertAir } from "@/components/invite/desert/desertAirRenderer";

interface DesertAirCanvasProps {
  /** 0 at sunset, 1 once night has fallen. */
  night: MotionValue<number>;
}

export default function DesertAirCanvas({ night }: DesertAirCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const air = createDesertAir();
    let raf = 0;
    let last = performance.now();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      air.resize(window.innerWidth, window.innerHeight);
      air.draw(ctx, 0, 0, night.get());
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      air.draw(ctx, now / 1000, dt, night.get());
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    if (!reduced) raf = requestAnimationFrame(frame);
    // With reduced motion the sky still follows the scroll, it just does not twinkle
    const stopNight = reduced ? night.on("change", (value) => air.draw(ctx, 0, 0, value)) : undefined;
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      stopNight?.();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, night]);

  return <canvas ref={canvasRef} aria-hidden="true" className="dp-air" />;
}
