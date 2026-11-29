// Needs scroll progress to bring the two rings together above the date
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import EntwinedRings from "@/components/invite/obsidian/EntwinedRings";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface ObsidianDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function ObsidianDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: ObsidianDateSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "center 0.5"] });
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const month = new Intl.DateTimeFormat(localeTag, { month: "long", timeZone: "UTC" }).format(utc);

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <div ref={ref}>
        <EntwinedRings progress={reduced ? complete : scrollYProgress} />
      </div>

      <InviteReveal blur className="og-date">
        <span className="og-date-side font-editorial">{month}</span>
        <span className="og-date-day vc-foil font-editorial">{match[3]}</span>
        <span className="og-date-side font-editorial">{match[1]}</span>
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
