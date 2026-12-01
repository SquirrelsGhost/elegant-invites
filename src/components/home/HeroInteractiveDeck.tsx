// Needs state, a timer and Framer Motion to deal, fan and auto-turn the 3D stationery deck
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import HeroDeckCard from "@/components/home/HeroDeckCard";
import HeroDeckSlot, { type DeckSlot } from "@/components/home/HeroDeckSlot";
import { getTemplateBySlug, TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import type { Locale } from "@/lib/seoLocales";
import { useIsDesktop } from "@/lib/useIsDesktop";

interface HeroInteractiveDeckProps {
  locale: Locale;
  previewCta: string;
  customizeCta: string;
}

const FEATURED_SLUGS = [
  "velvet-champagne-wedding",
  "istanbul-imperial-sunnet",
  "amalfi-botanical-wedding",
  "obsidian-gold-engagement",
] as const;

const AUTO_TURN_MS = 5600;
const ARROW_CLS =
  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] transition-all duration-300 hover:scale-110 hover:border-[var(--accent)] hover:text-[var(--ink)] active:scale-95";

function slotFor(offset: number, total: number): DeckSlot {
  if (offset === 0) return "front";
  if (offset === 1) return "right";
  if (offset === total - 1) return "left";
  return "back";
}

export default function HeroInteractiveDeck({ locale, previewCta, customizeCta }: HeroInteractiveDeckProps) {
  const suites = FEATURED_SLUGS.map((s) => getTemplateBySlug(s) ?? TEMPLATES_CATALOG[0]);
  const total = suites.length;
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dealt, setDealt] = useState(false);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const { scrollY } = useScroll();
  const liftY = useTransform(scrollY, [0, 700], [0, -64]);
  const lean = useTransform(scrollY, [0, 700], [0, -3]);
  const autoTurn = dealt && !paused && !reduced;

  useEffect(() => {
    const timer = window.setTimeout(() => setDealt(true), 1900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!autoTurn) return;
    const timer = window.setTimeout(() => setIdx((i) => (i + 1) % total), AUTO_TURN_MS);
    return () => window.clearTimeout(timer);
  }, [idx, autoTurn, total]);

  return (
    <motion.div
      style={isDesktop ? { y: liftY, rotate: lean } : undefined}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative mx-auto max-w-md space-y-5"
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="flex flex-wrap justify-center gap-1.5"
      >
        {suites.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setIdx(i)}
            aria-pressed={i === idx}
            className={`relative cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors duration-300 ${
              i === idx
                ? "border-[var(--accent)] text-[var(--accent-ink)]"
                : "border-[var(--border)] bg-[var(--surface)]/80 text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {i === idx && (
              <motion.span
                layoutId="hero-suite-pill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[var(--accent)]"
              />
            )}
            <span className="relative z-10">{item.name}</span>
          </button>
        ))}
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-[320px] py-2 sm:max-w-[375px]">
        {suites.map((suite, i) => {
          const offset = (i - idx + total) % total;
          return (
            <HeroDeckSlot
              key={suite.slug}
              slot={slotFor(offset, total)}
              order={offset}
              dealt={dealt}
              pickLabel={suite.name}
              onPick={() => setIdx(i)}
            >
              <HeroDeckCard
                suite={suite}
                locale={locale}
                active={offset === 0}
                previewCta={previewCta}
                customizeCta={customizeCta}
              />
            </HeroDeckSlot>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-3">
        <button type="button" onClick={() => setIdx((idx - 1 + total) % total)} aria-label="Previous suite" className={ARROW_CLS}>
          <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <span className="flex flex-col items-center gap-1.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--ink-muted)]">
            0{idx + 1} / 0{total}
          </span>
          <span className="block h-px w-16 overflow-hidden bg-[var(--border)]">
            {autoTurn && (
              <span
                key={idx}
                className="hx-deck-timer block h-full origin-left bg-[var(--accent)]"
                style={{ animationDuration: `${AUTO_TURN_MS}ms` }}
              />
            )}
          </span>
        </span>
        <button type="button" onClick={() => setIdx((idx + 1) % total)} aria-label="Next suite" className={ARROW_CLS}>
          <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </motion.div>
  );
}
