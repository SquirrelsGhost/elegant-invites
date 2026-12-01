// Needs Framer Motion for the staged hero entrance, scroll parallax and magnetic pill CTAs
"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import SparkGlyph from "@/components/home/SparkGlyph";
import MagneticPillLink from "@/components/motion/MagneticPillLink";
import SplitRevealText from "@/components/motion/SplitRevealText";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";

interface HeroEditorialColumnProps {
  locale: Locale;
  copy: ITranslation["Hero"];
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STAGE: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12, delayChildren: 0.75 } },
};

const RISE: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(10px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EDITORIAL_EASE } },
};

const POP: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.9 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 210, damping: 18 } },
};

export default function HeroEditorialColumn({ locale, copy }: HeroEditorialColumnProps) {
  const trustParts = copy.trustLine.split("·").map((s) => s.trim()).filter(Boolean);
  const { scrollY } = useScroll();
  const driftY = useTransform(scrollY, [0, 700], [0, 56]);

  return (
    <motion.div className="lg:col-span-7" style={{ y: driftY }}>
      <motion.div
        initial={{ opacity: 0, x: -18, clipPath: "inset(0 100% 0 0 round 999px)" }}
        animate={{ opacity: 1, x: 0, clipPath: "inset(0 0% 0 0 round 999px)" }}
        transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
        className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-1.5 shadow-xs"
      >
        <SparkGlyph className="hx-diamond-pulse h-2.5 w-2.5 text-[var(--accent)]" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          {copy.eyebrow}
        </span>
      </motion.div>

      <h1 className="font-editorial mt-7 text-5xl font-semibold leading-[1.03] tracking-[-0.02em] text-[var(--ink)] sm:text-6xl lg:text-[4.6rem]">
        <SplitRevealText text={copy.title} trigger="mount" delay={0.2} stagger={0.07} accentAfterDash />
      </h1>

      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.85, ease: EDITORIAL_EASE }}
        className="mt-7 block h-px w-40 origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-soft)] to-transparent"
      />

      <motion.div variants={STAGE} initial="hidden" animate="shown">
        <motion.p
          variants={RISE}
          className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
        >
          {copy.subtitle}
        </motion.p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <motion.div variants={POP}>
            <MagneticPillLink href={buildLocalizedPath("/templates", locale)} variant="primary">
              {copy.primaryCta}
            </MagneticPillLink>
          </motion.div>
          <motion.div variants={POP}>
            <MagneticPillLink href={buildLocalizedPath("/pricing", locale)} variant="secondary" showArrow={false}>
              {copy.secondaryCta}
            </MagneticPillLink>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium tracking-wide text-[var(--ink-muted)]">
          {trustParts.map((part, i) => (
            <motion.span key={part} variants={RISE} className="inline-flex items-center gap-4">
              {i > 0 && <SparkGlyph className="h-2 w-2 text-[var(--accent)]/75" />}
              <span>{part}</span>
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
