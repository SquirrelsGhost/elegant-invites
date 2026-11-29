// Needs scroll progress to circle the wedding day on the calendar leaf
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import MonthCalendar from "@/components/invite/peony/MonthCalendar";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface PeonyDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

export default function PeonyDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: PeonyDateSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "center 0.5"] });
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const longDate = new Intl.DateTimeFormat(localeTag, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(utc);

  return (
    <section className="vc-scene pa-date-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <div ref={ref}>
        <InviteReveal blur className="pa-cal-wrap">
          <MonthCalendar year={Number(match[1])} month={Number(match[2])} day={Number(match[3])} localeTag={localeTag} progress={reduced ? complete : scrollYProgress} />
        </InviteReveal>
      </div>

      <InviteReveal>
        <p className="pa-date-long font-editorial">{longDate}</p>
        {timeLabel && <p className="vc-eyebrow vc-eyebrow-dim mt-4">{timeLabel}</p>}
      </InviteReveal>

      <InviteReveal className="vc-countdown">
        {countdown}
        <p className="vc-until font-editorial">{untilLabel}</p>
      </InviteReveal>
    </section>
  );
}
