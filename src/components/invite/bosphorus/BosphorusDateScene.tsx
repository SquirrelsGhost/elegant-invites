// Needs scroll progress to turn the star medallion around the date
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import StarRosette from "@/components/invite/bosphorus/StarRosette";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface BosphorusDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function BosphorusDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: BosphorusDateSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const turn = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : -70, reduced ? 0 : 70]);
  const counterTurn = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 90, reduced ? 0 : -90]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [reduced ? 1 : 0.7, 1, 1]);
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const month = new Intl.DateTimeFormat(localeTag, { month: "long", timeZone: "UTC" }).format(utc);

  return (
    <section ref={ref} className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <motion.div className="bi-medallion" style={{ scale }}>
        <motion.div className="bi-medallion-ring" style={{ rotate: turn }}>
          <StarRosette rings={1} />
        </motion.div>
        <motion.div className="bi-medallion-ring bi-medallion-inner" style={{ rotate: counterTurn }}>
          <StarRosette rings={2} />
        </motion.div>
        <div className="bi-medallion-date">
          <span className="bi-medallion-month font-editorial">{month}</span>
          <span className="bi-medallion-day vc-foil font-editorial">{match[3]}</span>
          <span className="bi-medallion-year">{match[1]}</span>
        </div>
      </motion.div>

      {timeLabel && (
        <InviteReveal>
          <p className="vc-eyebrow vc-eyebrow-dim mt-10">{timeLabel}</p>
        </InviteReveal>
      )}

      <InviteReveal className="vc-countdown">
        {countdown}
        <p className="vc-until font-editorial">{untilLabel}</p>
      </InviteReveal>
    </section>
  );
}
