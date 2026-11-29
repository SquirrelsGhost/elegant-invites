// Needs Framer Motion to rule a line across each row as it scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import { INVITE_EASE } from "@/lib/inviteTheme";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface HennaProgrammeProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

/** The evening as an editorial list: big numerals, a ruled line for every moment. */
export default function HennaProgramme({ chapter, title, schedule }: HennaProgrammeProps) {
  const reduced = useReducedMotion();
  if (schedule.length === 0) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <h2 className="vc-title th-title font-editorial">{title}</h2>
      </InviteReveal>

      <ol className="th-programme">
        {schedule.map((item, idx) => (
          <li key={`${item.time}-${idx}`} className="th-row">
            <motion.i
              aria-hidden="true"
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 1.4, ease: INVITE_EASE }}
            />
            <InviteReveal blur className="th-row-inner">
              <span className="th-row-no">{String(idx + 1).padStart(2, "0")}</span>
              <span className="th-row-time font-editorial">{item.time}</span>
              <span className="th-row-text">
                <span className="th-row-title font-editorial">{item.title}</span>
                {item.subtitle && <span className="th-row-sub">{item.subtitle}</span>}
              </span>
            </InviteReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
