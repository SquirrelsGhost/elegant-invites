// Needs pointer spring physics for magnetic hover pull and trailing button-in-button arrow
"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MagneticPillLinkProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent";
  showArrow?: boolean;
  className?: string;
}

const SPRING_CFG = { stiffness: 320, damping: 22, mass: 0.5 };

export default function MagneticPillLink({
  href,
  onClick,
  type = "button",
  disabled = false,
  children,
  variant = "primary",
  showArrow = true,
  className,
}: MagneticPillLinkProps) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CFG);
  const y = useSpring(rawY, SPRING_CFG);

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    rawX.set(offsetX);
    rawY.set(offsetY);
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  const variantCls =
    variant === "accent"
      ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_14px_34px_-12px_rgba(169,129,67,0.55)]"
      : variant === "secondary"
        ? "border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--ink)] hover:border-[var(--accent)]/70"
        : "bg-[var(--ink)] text-[var(--bg)] shadow-[0_14px_34px_-14px_rgba(23,20,17,0.45)]";

  const arrowRingCls =
    variant === "secondary"
      ? "bg-[var(--ink)]/6 text-[var(--ink)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]"
      : "bg-white/15 text-current";

  const innerContent = (
    <span
      className={cn(
        "group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]",
        showArrow && "pr-2.5",
        variantCls,
        className,
      )}
    >
      <span aria-hidden="true" className="foil-shimmer pointer-events-none absolute inset-0" />
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <span
          aria-hidden="true"
          className={cn(
            "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105",
            arrowRingCls,
          )}
        >
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
        </span>
      )}
    </span>
  );

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x, y }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className="inline-flex w-full focus:outline-none">
          {innerContent}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className="inline-flex w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
