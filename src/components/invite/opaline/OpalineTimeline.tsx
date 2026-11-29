// Needs in-view detection to slide the glass rows in from alternating sides
"use client";

import { motion, useReducedMotion } from "framer-motion";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import { INVITE_EASE } from "@/lib/inviteTheme";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface OpalineTimelineProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

/** The day as a stack of glass capsules, each with its time in a pill of light. */
export default function OpalineTimeline({ chapter, title, schedule }: OpalineTimelineProps) {
  const reduced = useReducedMotion();
  if (schedule.length === 0) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <h2 className="vc-title font-editorial">{title}</h2>
      </InviteReveal>

      <ol className="oa-timeline">
        {schedule.map((item, idx) => (
          <motion.li
            key={`${item.time}-${idx}`}
            className="oa-row"
            initial={reduced ? false : { opacity: 0, x: idx % 2 === 0 ? -44 : 44, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.1, ease: INVITE_EASE, delay: 0.08 }}
          >
            <span className="oa-row-time">{item.time}</span>
            <span className="oa-row-text">
              <span className="oa-row-title font-editorial">{item.title}</span>
              {item.subtitle && <span className="oa-row-sub">{item.subtitle}</span>}
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
