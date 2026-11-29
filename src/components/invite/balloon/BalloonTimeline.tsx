// Needs Framer Motion so every moment floats in under its own little balloon
"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { BalloonSchemeName } from "@/components/invite/balloon/balloonPalette";
import HotAirBalloon from "@/components/invite/balloon/HotAirBalloon";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface BalloonTimelineProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

const SCHEMES: readonly BalloonSchemeName[] = ["coral", "teal", "mustard", "indigo", "sky"];

/** The programme as a flight plan: each moment is a tag carried by its own balloon, left and right in turn. */
export default function BalloonTimeline({ chapter, title, schedule }: BalloonTimelineProps) {
  const reduced = useReducedMotion();
  if (schedule.length === 0) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <h2 className="vc-title vc-foil font-editorial">{title}</h2>
      </InviteReveal>

      <ol className="kb-timeline">
        {schedule.map((item, idx) => (
          <li key={`${item.time}-${idx}`} className="kb-moment">
            <motion.span
              className="kb-moment-balloon"
              initial={reduced ? false : { y: 70, opacity: 0, rotate: idx % 2 ? 10 : -10 }}
              whileInView={{ y: 0, opacity: 1, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ type: "spring", stiffness: 46, damping: 9 }}
            >
              <HotAirBalloon scheme={SCHEMES[idx % SCHEMES.length]} className="kb-bob" flame />
            </motion.span>
            <InviteReveal blur delay={0.2} className="kb-moment-tag">
              <span className="kb-moment-time font-editorial">{item.time}</span>
              <span className="kb-moment-title font-editorial">{item.title}</span>
              {item.subtitle && <span className="kb-moment-sub">{item.subtitle}</span>}
            </InviteReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
