// Needs scroll progress to grow the lemon wreath around the date
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import LeafWreath from "@/components/invite/amalfi/LeafWreath";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface AmalfiDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function AmalfiDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: AmalfiDateSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "center 0.45"] });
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

      <div ref={ref} className="ab-date">
        <LeafWreath progress={reduced ? complete : scrollYProgress} />
        <InviteReveal blur className="ab-date-text">
          <span className="ab-date-weekday">{weekday}</span>
          <span className="ab-date-day vc-foil font-editorial">{match[3]}</span>
          <span className="ab-date-month font-editorial">
            {month} {match[1]}
          </span>
        </InviteReveal>
      </div>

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
