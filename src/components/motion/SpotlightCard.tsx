// Needs pointer motion values for subtle cursor-following champagne spotlight on Double-Bezel cards
"use client";

import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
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
  const mouseX = useMotionValue(-320);
  const mouseY = useMotionValue(-320);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-320);
    mouseY.set(-320);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative rounded-[2rem] p-1.5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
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
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlightBg }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
