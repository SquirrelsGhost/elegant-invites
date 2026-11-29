// Needs scroll progress to pour gold into the outlined day numeral
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface VelvetDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

function splitDate(iso: string, localeTag: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const month = new Intl.DateTimeFormat(localeTag, { month: "long", timeZone: "UTC" }).format(utc);
  return { day: match[3], month, year: match[1] };
}

export default function VelvetDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: VelvetDateSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.5"] });
  const pour = useTransform(scrollYProgress, [0, 1], ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]);
  const drift = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 60, 0]);
  const parts = splitDate(eventDateIso, localeTag);
  if (!parts) return null;

  return (
    <section ref={ref} className="vc-scene vc-date">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <motion.div className="vc-date-row" style={{ y: drift }}>
        <span className="vc-date-side font-editorial">{parts.month}</span>
        <span className="vc-day font-editorial" aria-label={parts.day}>
          <span className="vc-day-outline" aria-hidden="true">
            {parts.day}
          </span>
          <motion.span className="vc-day-fill vc-foil" aria-hidden="true" style={{ clipPath: reduced ? "none" : pour }}>
            {parts.day}
          </motion.span>
        </span>
        <span className="vc-date-side font-editorial">{parts.year}</span>
      </motion.div>

      {timeLabel && (
        <InviteReveal>
          <p className="vc-eyebrow vc-eyebrow-dim mt-8">{timeLabel}</p>
        </InviteReveal>
      )}

      <InviteReveal className="vc-countdown">
        {countdown}
        <p className="vc-until font-editorial">{untilLabel}</p>
      </InviteReveal>
    </section>
  );
}
