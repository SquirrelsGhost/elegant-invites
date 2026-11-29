// Needs a canvas render loop to walk the camera through the gallery and move the framed plate with it
"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import { drawGalleryRoom, frameHalf } from "@/components/invite/atelier/galleryRoomRenderer";

interface GalleryRoomCanvasProps {
  /** Flips to true when the guest taps: the camera walks to the far wall. */
  entering: boolean;
  /** The DOM plate that sits inside the far-wall frame and scales with it. */
  plateRef: RefObject<HTMLDivElement | null>;
}

export default function GalleryRoomCanvas({ entering, plateRef }: GalleryRoomCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enteredAt = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (entering && enteredAt.current === null) enteredAt.current = performance.now();
  }, [entering]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let mx = 0.5;
    let my = 0.5;
    const paint = (time: number, sinceEnter: number) => {
      const view = drawGalleryRoom(ctx, w, h, time, sinceEnter, mx, my);
      const plate = plateRef.current;
      if (!plate) return;
      plate.style.transform = `translate(-50%, -50%) translate(${view.vx - w / 2}px, ${view.vy - h / 2}px) scale(${view.scale})`;
      plate.style.opacity = String(1 - view.fade);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const { fw, fh } = frameHalf(w, h);
      plateRef.current?.style.setProperty("--pw", `${fw * w}px`);
      plateRef.current?.style.setProperty("--ph", `${fh * w}px`);
      if (reduced) paint(0, -1);
    };
    const onMove = (event: PointerEvent) => {
      mx = event.clientX / window.innerWidth;
      my = event.clientY / window.innerHeight;
    };
    const frame = (now: number) => {
      paint(now / 1000, enteredAt.current === null ? -1 : (now - enteredAt.current) / 1000);
      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    if (window.matchMedia("(pointer: fine)").matches) window.addEventListener("pointermove", onMove, { passive: true });
    if (!reduced) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced, plateRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="am-room" />;
}
