// Needs Framer Motion to stamp a rosette beside each line of the programme as it scrolls in
"use client";

import { motion, useReducedMotion } from "framer-motion";
import DurakRosette from "@/components/invite/ferman/DurakRosette";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface FermanTimelineProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

/** The programme set like the lines of a decree: each moment closed by a gold verse rosette. */
export default function FermanTimeline({ chapter, title, schedule }: FermanTimelineProps) {
  const reduced = useReducedMotion();
  if (schedule.length === 0) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <h2 className="vc-title vc-foil font-editorial">{title}</h2>
      </InviteReveal>

      <ol className="sf-timeline">
        {schedule.map((item, idx) => (
          <li key={`${item.time}-${idx}`} className="sf-moment">
            <motion.span
              className="sf-moment-mark"
              initial={reduced ? false : { scale: 0, rotate: -120, opacity: 0 }}
              whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ type: "spring", stiffness: 140, damping: 13 }}
            >
              <DurakRosette />
            </motion.span>
            <InviteReveal blur delay={0.12} className="sf-moment-inner">
              <span className="sf-moment-time">{item.time}</span>
              <span className="sf-moment-title font-editorial">{item.title}</span>
              {item.subtitle && <span className="sf-moment-sub">{item.subtitle}</span>}
            </InviteReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
