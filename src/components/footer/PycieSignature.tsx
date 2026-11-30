// Needs Framer Motion whileInView path-draw and pointer-tracking spotlight for the animated signature
"use client";

import type { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PYCIE_URL } from "@/lib/constants";

interface PycieSignatureProps {
  href?: string;
  className?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const STAR_PATH = "M12 2.5Q12 12 21.5 12Q12 12 12 21.5Q12 12 2.5 12Q12 12 12 2.5Z";
const FLOURISH_PATH = "M2 6.5C22 2.2 46 8.2 86 3.5";

export default function PycieSignature({ href = PYCIE_URL, className = "" }: PycieSignatureProps) {
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);
  const spotX = useSpring(mouseX, { stiffness: 320, damping: 28 });
  const spotY = useSpring(mouseY, { stiffness: 320, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(120px circle at ${spotX}px ${spotY}px, color-mix(in srgb, var(--accent) 20%, transparent), transparent 72%)`;

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      dir="ltr"
      aria-label="Designed by pycie.com"
      onMouseMove={handleMouseMove}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.72, delay: 0.85, ease: EDITORIAL_EASE }}
      whileHover={reducedMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={reducedMotion ? undefined : { scale: 0.985 }}
      className={`pycie-sig group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[var(--surface)]/80 px-4 py-2 backdrop-blur-md shadow-[var(--shadow-luxury)] ring-1 ring-[var(--border)]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${className}`}
    >
      <span aria-hidden="true" className="pycie-sig-beam" />
      <span aria-hidden="true" className="pycie-sig-sheen" />
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="relative h-3.5 w-3.5 shrink-0"
      >
        <g className="pycie-sig-star-turn">
          <path className="pycie-sig-star" d={STAR_PATH} fill="var(--accent)" />
        </g>
      </svg>

      <span className="relative text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] transition-colors duration-300 group-hover:text-[var(--ink)]">
        Designed by
      </span>

      <span className="relative inline-flex flex-col pb-1">
        <span className="font-editorial text-[16px] font-semibold italic leading-none tracking-[0.01em] hx-foil-text pycie-sig-foil">
          pycie.com
        </span>
        <svg
          viewBox="0 0 88 10"
          fill="none"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute -bottom-0.5 left-0 h-2.5 w-full overflow-visible transition-[filter] duration-300 group-hover:drop-shadow-[0_0_4px_var(--accent-soft)]"
        >
          <motion.path
            d={FLOURISH_PATH}
            stroke="var(--accent)"
            strokeWidth="1.35"
            strokeLinecap="round"
            initial={reducedMotion ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.05, delay: 1.0, ease: EDITORIAL_EASE }}
          />
        </svg>
      </span>

      <span aria-hidden="true" className="relative inline-flex h-3.5 w-3.5 shrink-0 overflow-hidden">
        <ArrowUpRight className="pycie-sig-arrow-primary h-3.5 w-3.5 text-[var(--ink-muted)]" />
        <ArrowUpRight className="pycie-sig-arrow-clone absolute inset-0 h-3.5 w-3.5 text-[var(--accent)]" />
      </span>
    </motion.a>
  );
}
