// Needs in-view detection to lay the menu card on the table and print its courses one after another
"use client";

import { motion, useReducedMotion } from "framer-motion";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import { MENU_VARS } from "@/components/invite/soiree/soireePalette";
import { INVITE_EASE } from "@/lib/inviteTheme";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface MenuCardProps {
  chapter: string;
  title: string;
  monogram: string;
  schedule: readonly InvitationScheduleItem[];
  dressCodeLabel: string;
  dressCode: string;
  note: string;
}

const COURSE = { hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } };

/** The evening's programme, printed like the menu card that waits on each guest's plate. */
export default function MenuCard({ chapter, title, monogram, schedule, dressCodeLabel, dressCode, note }: MenuCardProps) {
  const reduced = useReducedMotion();
  if (schedule.length === 0) return null;

  return (
    <section className="vc-scene sn-menu-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
      </InviteReveal>

      <motion.div
        className="inv-root sn-menu"
        style={MENU_VARS}
        initial={reduced ? false : { opacity: 0, y: 70, rotate: -7 }}
        whileInView={{ opacity: 1, y: 0, rotate: -1 }}
        viewport={{ once: true, margin: "0px 0px -14% 0px" }}
        transition={{ duration: 1.5, ease: INVITE_EASE }}
      >
        <span className="sn-menu-mono font-editorial">{monogram}</span>
        <h2 className="sn-menu-title font-editorial">{title}</h2>

        <motion.ol initial={reduced ? false : "hidden"} whileInView="shown" viewport={{ once: true, margin: "0px 0px -20% 0px" }} transition={{ staggerChildren: 0.28, delayChildren: 0.5 }}>
          {schedule.map((item, idx) => (
            <motion.li key={`${item.time}-${idx}`} variants={COURSE} transition={{ duration: 1, ease: INVITE_EASE }}>
              <span className="sn-menu-time">{item.time}</span>
              <span className="sn-menu-course font-editorial">{item.title}</span>
              {item.subtitle && <span className="sn-menu-sub font-editorial">{item.subtitle}</span>}
            </motion.li>
          ))}
        </motion.ol>

        {dressCode && (
          <p className="sn-menu-dress font-editorial">
            <span>{dressCodeLabel}</span>
            {dressCode}
          </p>
        )}
      </motion.div>

      {note && (
        <InviteReveal>
          <p className="mx-auto mt-12 max-w-md text-sm leading-relaxed opacity-70">{note}</p>
        </InviteReveal>
      )}
    </section>
  );
}
