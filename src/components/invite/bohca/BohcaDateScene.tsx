// Needs scroll progress to sew the hoop around the date
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import EmbroideryHoop from "@/components/invite/bohca/EmbroideryHoop";
import { getKinaDateParts } from "@/components/invite/kinaSuite/kinaDate";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import type { Locale } from "@/lib/localeCatalog";

interface BohcaDateSceneProps {
  eventDateIso: string;
  locale: Locale;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function BohcaDateScene({ eventDateIso, locale, timeLabel, chapter, untilLabel, countdown }: BohcaDateSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.42"] });
  const date = getKinaDateParts(eventDateIso, locale);
  if (!date) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <div ref={ref} className="zb-hoop-wrap">
        <EmbroideryHoop progress={reduced ? complete : scrollYProgress} />
        <InviteReveal blur className="zb-date">
          <span className="zb-date-side">{date.month}</span>
          <span className="zb-date-day vc-foil font-editorial">{date.day}</span>
          <span className="zb-date-side">{date.year}</span>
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
