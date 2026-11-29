// Needs scroll progress to grow the illumination around the date
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import IlluminatedPanel from "@/components/invite/ferman/IlluminatedPanel";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface FermanDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function FermanDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: FermanDateSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const month = new Intl.DateTimeFormat(localeTag, { month: "long", timeZone: "UTC" }).format(utc);
  const weekday = new Intl.DateTimeFormat(localeTag, { weekday: "long", timeZone: "UTC" }).format(utc);

  return (
    <section ref={ref} className="vc-scene sf-date">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <div className="sf-date-row">
        <IlluminatedPanel day={match[3]} progress={reduced ? complete : scrollYProgress} />
        <InviteReveal blur delay={0.15} className="sf-date-text">
          <span className="sf-date-weekday">{weekday}</span>
          <span className="sf-date-month vc-foil font-editorial">{month}</span>
          <span className="sf-date-year">{match[1]}</span>
        </InviteReveal>
      </div>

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
