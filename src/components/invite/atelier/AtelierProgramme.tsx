// Needs in-view detection to rule each programme row and lift its text into place
"use client";

import { motion, useReducedMotion } from "framer-motion";
import AtelierSectionHead from "@/components/invite/atelier/AtelierSectionHead";
import { INVITE_EASE } from "@/lib/inviteTheme";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface AtelierProgrammeProps {
  chapter: string;
  schedule: readonly InvitationScheduleItem[];
}

/** The day as an exhibition programme: a ruled table with oversized times. */
export default function AtelierProgramme({ chapter, schedule }: AtelierProgrammeProps) {
  const reduced = useReducedMotion();
  if (schedule.length === 0) return null;

  return (
    <section className="am-section">
      <AtelierSectionHead index="03" label={chapter} />

      <ol className="am-programme">
        {schedule.map((item, idx) => (
          <motion.li
            key={`${item.time}-${idx}`}
            className="am-row"
            initial={reduced ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ staggerChildren: 0.12 }}
          >
            <span className="am-mask">
              <motion.span className="am-row-time" variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }} transition={{ duration: 1.1, ease: INVITE_EASE }}>
                {item.time}
              </motion.span>
            </span>
            <motion.span className="am-row-body" variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } }} transition={{ duration: 0.9, ease: INVITE_EASE }}>
              <span className="am-row-title">{item.title}</span>
              {item.subtitle && <span className="am-row-sub">{item.subtitle}</span>}
            </motion.span>
            <span className="am-row-index" aria-hidden="true">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <motion.i aria-hidden="true" variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }} transition={{ duration: 1.4, ease: INVITE_EASE }} />
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
