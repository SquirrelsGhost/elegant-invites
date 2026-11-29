// Needs scroll progress to let the date balloon rise and sway through the scene
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HotAirBalloon from "@/components/invite/balloon/HotAirBalloon";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface BalloonDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function BalloonDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: BalloonDateSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? ["0%", "0%", "0%"] : ["38%", "0%", "-14%"]);
  const rotate = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], reduced ? [0, 0, 0, 0] : [-7, 3, -2, 4]);
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const month = new Intl.DateTimeFormat(localeTag, { month: "long", timeZone: "UTC" }).format(utc);
  const weekday = new Intl.DateTimeFormat(localeTag, { weekday: "long", timeZone: "UTC" }).format(utc);

  return (
    <section ref={ref} className="vc-scene kb-date">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <motion.div className="kb-date-balloon" style={{ y, rotate }}>
        <span className="kb-date-halo" aria-hidden="true" />
        <HotAirBalloon scheme="blush" flame />
        <span className="kb-date-day font-editorial">{match[3]}</span>
      </motion.div>

      <InviteReveal blur className="kb-date-text">
        <span className="kb-date-weekday">{weekday}</span>
        <span className="kb-date-month vc-foil font-editorial">{month}</span>
        <span className="kb-date-year">{match[1]}</span>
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
