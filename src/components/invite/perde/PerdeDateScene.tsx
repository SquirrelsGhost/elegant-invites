// Needs scroll progress to lower the lantern on its chain
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HangingLantern from "@/components/invite/perde/HangingLantern";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface PerdeDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function PerdeDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: PerdeDateSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0.05, 0.42], reduced ? ["0%", "0%"] : ["-46%", "0%"]);
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const month = new Intl.DateTimeFormat(localeTag, { month: "long", timeZone: "UTC" }).format(utc);
  const weekday = new Intl.DateTimeFormat(localeTag, { weekday: "long", timeZone: "UTC" }).format(utc);

  return (
    <section ref={ref} className="vc-scene hp-date">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <motion.div className="hp-lantern" style={{ y }}>
        <div className="hp-lantern-swing">
          <HangingLantern />
          <span className="hp-lantern-day font-editorial">{match[3]}</span>
        </div>
      </motion.div>

      <InviteReveal blur className="hp-date-text">
        <span className="hp-date-weekday">{weekday}</span>
        <span className="hp-date-month vc-foil font-editorial">{month}</span>
        <span className="hp-date-year">{match[1]}</span>
      </InviteReveal>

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
