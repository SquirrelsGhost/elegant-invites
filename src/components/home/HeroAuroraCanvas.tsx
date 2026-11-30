// Needs a canvas, the pointer and a frame loop for the drifting gold dust behind the hero
"use client";

import { useEffect, useRef } from "react";
import { createAuroraScene } from "@/components/home/heroAuroraRenderer";

interface HeroAuroraCanvasProps {
  className?: string;
}

function readTint(): { rgb: string; dark: boolean } {
  const dark = document.documentElement.classList.contains("dark");
  return { rgb: dark ? "230, 203, 149" : "190, 148, 78", dark };
}

export default function HeroAuroraCanvas({ className = "" }: HeroAuroraCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const scene = createAuroraScene(canvas);
    if (!scene) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = true;
    let hostWidth = 1;
    let hostHeight = 1;

    const applyTint = () => {
      const { rgb, dark } = readTint();
      scene.setTint(rgb, dark);
    };
    const fit = () => {
      const rect = host.getBoundingClientRect();
      hostWidth = Math.max(1, rect.width);
      hostHeight = Math.max(1, rect.height);
      scene.resize(rect.width, rect.height, Math.min(window.devicePixelRatio || 1, 1.25));
      if (reduced) scene.draw(0);
    };
    const loop = (time: number) => {
      scene.draw(time);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (!reduced && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const onPointer = (e: PointerEvent) => {
      scene.setPointer(e.clientX / hostWidth, Math.min(1, Math.max(0, e.clientY / hostHeight)));
    };

    applyTint();
    fit();
    start();

    const resizeObs = new ResizeObserver(fit);
    resizeObs.observe(host);
    const viewObs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    viewObs.observe(host);
    const themeObs = new MutationObserver(() => {
      applyTint();
      if (reduced) scene.draw(0);
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    host.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(frame);
      resizeObs.disconnect();
      viewObs.disconnect();
      themeObs.disconnect();
      host.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`hx-fade-in pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
