// Needs scroll progress to raise the rod that carries the programme, and springs for its discs
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import PerdeToken from "@/components/invite/perde/PerdeToken";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface PerdeTimelineProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

/** The programme threaded on a puppeteer's rod: a coloured disc for every act of the evening. */
export default function PerdeTimeline({ chapter, title, schedule }: PerdeTimelineProps) {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  if (schedule.length === 0) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <h2 className="vc-title vc-foil font-editorial">{title}</h2>
      </InviteReveal>

      <ol ref={ref} className="hp-timeline">
        <motion.span className="hp-timeline-rod" aria-hidden="true" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        {schedule.map((item, idx) => (
          <li key={`${item.time}-${idx}`} className="hp-moment">
            <motion.span
              className="hp-moment-token"
              initial={reduced ? false : { scale: 0, rotate: -160 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -14% 0px" }}
              transition={{ type: "spring", stiffness: 150, damping: 12 }}
            >
              <PerdeToken order={idx} />
            </motion.span>
            <InviteReveal blur delay={0.12} className="hp-moment-inner">
              <span className="hp-moment-time">{item.time}</span>
              <span className="hp-moment-title font-editorial">{item.title}</span>
              {item.subtitle && <span className="hp-moment-sub">{item.subtitle}</span>}
            </InviteReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
