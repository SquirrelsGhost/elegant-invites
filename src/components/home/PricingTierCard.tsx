// Needs Framer Motion variants for the in-view rise, the counting price and the ticking feature list
"use client";

import { motion, type Variants } from "framer-motion";
import { Check } from "lucide-react";
import CheckoutPassButton from "@/components/home/CheckoutPassButton";
import CountUpNumber from "@/components/motion/CountUpNumber";
import SpotlightCard from "@/components/motion/SpotlightCard";
import type { PricingTier } from "@/types/invite.types";
import type { AddonId } from "@/types/upsell.types";

interface PricingTierCardProps {
  tier: PricingTier;
  features: readonly string[];
  oneTimeLabel: string;
  ctaLabel: string;
  popular: boolean;
  index: number;
  templateSlug?: string;
  addons?: readonly AddonId[];
  addonsTotalEur?: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CARD: Variants = {
  hidden: { opacity: 0, y: 70, rotateX: 16, scale: 0.95 },
  shown: (delay: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { duration: 1.05, delay, ease: EDITORIAL_EASE, staggerChildren: 0.09, delayChildren: delay + 0.45 },
  }),
};

const FEATURE: Variants = {
  hidden: { opacity: 0, x: -14 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EDITORIAL_EASE } },
};

const TICK: Variants = {
  hidden: { scale: 0, rotate: -90 },
  shown: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 320, damping: 15 } },
};

export default function PricingTierCard({
  tier,
  features,
  oneTimeLabel,
  ctaLabel,
  popular,
  index,
  templateSlug,
  addons = [],
  addonsTotalEur = 0,
}: PricingTierCardProps) {
  const delay = index * 0.14;
  const totalEur = tier.priceEur + addonsTotalEur;

  return (
    <motion.div
      variants={CARD}
      custom={delay}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      style={{ transformPerspective: 1100, transformOrigin: "50% 100%" }}
      className="relative h-full rounded-[2rem]"
    >
      <SpotlightCard highlighted={popular} className="h-full" coreClassName="flex flex-col justify-between p-7 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-editorial text-3xl font-semibold text-[var(--ink)]">{tier.name}</h3>
            {tier.badge && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {popular && <span aria-hidden="true" className="hx-diamond-pulse h-1 w-1 rotate-45 bg-[var(--accent)]" />}
                {tier.badge}
              </span>
            )}
          </div>

          <div className="mt-5 flex items-baseline gap-2 border-b border-[var(--border)]/80 pb-5">
            <span className={`font-editorial text-6xl font-semibold tracking-tight ${popular ? "hx-foil-text" : "text-[var(--ink)]"}`}>
              <CountUpNumber value={tier.priceEur} prefix="€" delay={delay + 0.35} />
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">/ {oneTimeLabel}</span>
          </div>

          <ul className="mt-6 space-y-3.5 text-sm text-[var(--ink-muted)]">
            {features.map((feat) => (
              <motion.li key={feat} variants={FEATURE} className="flex items-start gap-3">
                <motion.span
                  variants={TICK}
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/12 text-[var(--accent)]"
                >
                  <Check className="h-3 w-3" strokeWidth={2} />
                </motion.span>
                <span>{feat}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-2">
          <CheckoutPassButton
            tierId={tier.id}
            templateSlug={templateSlug}
            addons={addons}
            totalPriceEur={totalEur}
            label={ctaLabel}
            highlight={popular}
          />
        </div>
      </SpotlightCard>
      {popular && <span aria-hidden="true" className="hx-beam" />}
    </motion.div>
  );
}
