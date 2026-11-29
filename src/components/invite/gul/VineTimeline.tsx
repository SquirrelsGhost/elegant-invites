// Needs scroll progress to grow the vine and open a rosebud at every moment
"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import RoseGlyph, { RoseDefs } from "@/components/invite/gul/RoseGlyph";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import { INVITE_EASE } from "@/lib/inviteTheme";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface VineTimelineProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

/** The evening as a climbing rose: the stem grows as guests scroll and a bud opens at each moment. */
export default function VineTimeline({ chapter, title, schedule }: VineTimelineProps) {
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

      <ol ref={ref} className="gb-vine">
        <motion.span className="gb-vine-stem" aria-hidden="true" style={{ "--p": reduced ? 1 : scrollYProgress } as unknown as CSSProperties}>
          <svg viewBox="0 0 40 300" preserveAspectRatio="none">
            <path d="M20 0C38 25 2 50 20 75C38 100 2 125 20 150C38 175 2 200 20 225C38 250 2 275 20 300" />
          </svg>
        </motion.span>
        {schedule.map((item, idx) => (
          <li key={`${item.time}-${idx}`} className="gb-vine-moment">
            <motion.svg
              className="gb-vine-bud"
              viewBox="-40 -40 80 80"
              aria-hidden="true"
              initial={reduced ? false : { scale: 0.2, rotate: -140, opacity: 0 }}
              whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -18% 0px" }}
              transition={{ duration: 1.5, ease: INVITE_EASE }}
            >
              <RoseDefs />
              <path className="gb-divider-leaf" d="M-16 6C-28 0 -38 6 -38 14C-28 18 -20 14 -16 6ZM16 -6C28 -14 38 -8 38 0C28 6 20 2 16 -6Z" />
              <RoseGlyph size={26} fromLayer={1} turn={idx * 40} />
            </motion.svg>
            <InviteReveal blur className="gb-vine-text">
              <span className="gb-vine-time vc-foil font-editorial">{item.time}</span>
              <span className="gb-vine-title font-editorial">{item.title}</span>
              {item.subtitle && <span className="gb-vine-sub">{item.subtitle}</span>}
            </InviteReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
