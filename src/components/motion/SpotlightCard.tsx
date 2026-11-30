// Needs pointer tracking for subtle cursor-following champagne spotlight on Double-Bezel cards
"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  coreClassName?: string;
  spotlightColor?: string;
  highlighted?: boolean;
}

export default function SpotlightCard({
  children,
  className,
  coreClassName,
  spotlightColor = "rgba(184, 147, 82, 0.13)",
  highlighted = false,
}: SpotlightCardProps) {
  const spotRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  function handleMouseEnter(e: MouseEvent<HTMLDivElement>) {
    rectRef.current = e.currentTarget.getBoundingClientRect();
  }

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const spot = spotRef.current;
    if (!spot) return;
    const rect = rectRef.current ?? e.currentTarget.getBoundingClientRect();
    rectRef.current = rect;
    const x = e.clientX - rect.left - 190;
    const y = e.clientY - rect.top - 190;
    spot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }

  function handleMouseLeave() {
    rectRef.current = null;
  }

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative rounded-[2rem] p-1.5 transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
        highlighted
          ? "bg-gradient-to-b from-[var(--accent)]/35 via-[var(--accent)]/12 to-transparent ring-1 ring-[var(--accent)]/45"
          : "atelier-shell",
        className,
      )}
    >
      <div
        className={cn(
          "atelier-core relative h-full w-full overflow-hidden rounded-[calc(2rem-0.375rem)]",
          coreClassName,
        )}
      >
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[380px] w-[380px] opacity-0 transition-opacity duration-500 will-change-transform group-hover:opacity-100"
          style={{ background: `radial-gradient(circle, ${spotlightColor} 0%, transparent 75%)` }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
