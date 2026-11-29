// Needs in-view detection to draw the section rule as the chapter scrolls in
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface AtelierSectionHeadProps {
  index: string;
  label: string;
}

/** Catalogue-style chapter head: running number, label and a hairline that draws itself. */
export default function AtelierSectionHead({ index, label }: AtelierSectionHeadProps) {
  const reduced = useReducedMotion();

  return (
    <header className="am-head">
      <span className="am-head-index">{index}</span>
      <span className="am-head-label">{label}</span>
      <motion.i
        aria-hidden="true"
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.6, ease: INVITE_EASE }}
      />
    </header>
  );
}
