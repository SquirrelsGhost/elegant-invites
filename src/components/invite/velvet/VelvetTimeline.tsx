// Needs scroll progress to pour the gold thread down the evening's timeline
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface VelvetTimelineProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

export default function VelvetTimeline({ chapter, title, schedule }: VelvetTimelineProps) {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  if (schedule.length === 0) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <h2 className="vc-title font-editorial">{title}</h2>
      </InviteReveal>

      <ol ref={ref} className="vc-timeline">
        <motion.span className="vc-thread" aria-hidden="true" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        {schedule.map((item, idx) => (
          <li key={`${item.time}-${idx}`} className="vc-moment">
            <InviteReveal blur className="vc-moment-inner">
              <span className="vc-moment-time vc-foil font-editorial">{item.time}</span>
              <span className="vc-moment-title font-editorial">{item.title}</span>
              {item.subtitle && <span className="vc-moment-sub">{item.subtitle}</span>}
            </InviteReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
