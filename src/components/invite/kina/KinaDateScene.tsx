// Needs scroll progress to light the candles around the date
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import KinaCandleTray from "@/components/invite/kina/KinaCandleTray";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface KinaDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function KinaDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: KinaDateSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.78", "center 0.4"] });
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const month = new Intl.DateTimeFormat(localeTag, { month: "long", timeZone: "UTC" }).format(utc);
  const weekday = new Intl.DateTimeFormat(localeTag, { weekday: "long", timeZone: "UTC" }).format(utc);

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <div ref={ref} className="sk-tray-wrap">
        <KinaCandleTray progress={reduced ? complete : scrollYProgress} />
        <InviteReveal blur className="sk-date">
          <span className="sk-date-side">{month}</span>
          <span className="sk-date-day vc-foil font-editorial">{match[3]}</span>
          <span className="sk-date-side">{match[1]}</span>
        </InviteReveal>
      </div>

      <InviteReveal>
        <p className="sk-weekday font-editorial">{weekday}</p>
        {timeLabel && <p className="vc-eyebrow vc-eyebrow-dim mt-4">{timeLabel}</p>}
      </InviteReveal>

      <InviteReveal className="vc-countdown">
        {countdown}
        <p className="vc-until font-editorial">{untilLabel}</p>
      </InviteReveal>
    </section>
  );
}
