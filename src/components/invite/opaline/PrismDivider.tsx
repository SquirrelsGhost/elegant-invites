// Needs in-view detection so the line opens from the prism outwards
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

/** A hairline with a small turning prism in its middle, used between the chapters. */
export default function PrismDivider() {
  const reduced = useReducedMotion();
  const view = { once: true, margin: "0px 0px -12% 0px" };
  const line = { initial: reduced ? false : { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: view, transition: { duration: 1.4, ease: INVITE_EASE, delay: 0.2 } } as const;

  return (
    <div className="oa-divider" aria-hidden="true">
      <motion.i {...line} />
      <motion.span
        className="oa-divider-prism"
        initial={reduced ? false : { scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 45 }}
        viewport={view}
        transition={{ duration: 1.1, ease: INVITE_EASE }}
      />
      <motion.i {...line} />
    </div>
  );
}
