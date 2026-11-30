// Needs scroll velocity and a viewport-gated frame loop so the band speeds up and leans while visible
"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface VelocityMarqueeProps {
  children: ReactNode;
  /** Percent of one track per second; negative runs left, positive runs right. */
  speed?: number;
  className?: string;
}

function wrapPercent(value: number): number {
  const range = 50;
  return ((((value + range) % range) + range) % range) - range;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

export default function VelocityMarquee({ children, speed = -1.6, className = "" }: VelocityMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pos = speed > 0 ? -50 : 0;
    let velocity = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let raf = 0;
    let visible = false;

    const tick = (now: number) => {
      const dt = Math.min(0.064, (now - lastTime) / 1000);
      lastTime = now;

      const currentScroll = window.scrollY;
      const instVelocity = dt > 0 ? (currentScroll - lastScrollY) / dt : 0;
      lastScrollY = currentScroll;
      velocity += (instVelocity - velocity) * 0.14;

      const norm = clamp(velocity / 1800, -1, 1);
      const boost = Math.abs(norm) * 4;
      const skew = clamp(-norm * 5, -5, 5);
      pos = wrapPercent(pos + speed * (1 + boost) * dt);

      track.style.transform = `translate3d(${pos.toFixed(3)}%, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    const syncRun = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden) {
        lastScrollY = window.scrollY;
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncRun();
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(container);
    document.addEventListener("visibilitychange", syncRun);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", syncRun);
    };
  }, [speed]);

  return (
    <div ref={containerRef} className={`overflow-hidden [contain:layout_paint_style] ${className}`}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
