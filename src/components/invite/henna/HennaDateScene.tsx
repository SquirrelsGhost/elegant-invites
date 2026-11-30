// Needs scroll progress to light the moon phases above the date
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import MoonPhases from "@/components/invite/henna/MoonPhases";
import { getKinaDateParts } from "@/components/invite/kinaSuite/kinaDate";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import type { Locale } from "@/lib/localeCatalog";

interface HennaDateSceneProps {
  eventDateIso: string;
  locale: Locale;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function HennaDateScene({ eventDateIso, locale, timeLabel, chapter, untilLabel, countdown }: HennaDateSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.45"] });
  const date = getKinaDateParts(eventDateIso, locale);
  if (!date) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <div ref={ref} className="th-date">
        <MoonPhases progress={reduced ? complete : scrollYProgress} />
        <InviteReveal blur>
          <p className="th-date-day font-editorial">{date.day}</p>
          <p className="th-date-line">
            <span>{date.month}</span>
            <i aria-hidden="true" />
            <span>{date.year}</span>
          </p>
        </InviteReveal>
      </div>

      <InviteReveal>
        <p className="ks-weekday font-editorial">{date.weekday}</p>
        {timeLabel && <p className="vc-eyebrow vc-eyebrow-dim mt-4">{timeLabel}</p>}
      </InviteReveal>

      <InviteReveal className="vc-countdown">
        {countdown}
        <p className="vc-until font-editorial">{untilLabel}</p>
      </InviteReveal>
    </section>
  );
}
