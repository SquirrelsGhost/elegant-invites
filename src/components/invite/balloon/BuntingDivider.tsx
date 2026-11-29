// Needs Framer Motion to drop the pennants onto the line one by one
"use client";

import { motion, useReducedMotion } from "framer-motion";

const FLAG_COLORS = ["#E0694C", "#F2B544", "#3C9A97", "#FFF1DC", "#34467F"];
const FLAGS = Array.from({ length: 9 }, (_, i) => {
  const t = (i + 0.5) / 9;
  const x = 10 + t * 220;
  const y = 6 + 22 * 4 * t * (1 - t);
  return { x, y, color: FLAG_COLORS[i % FLAG_COLORS.length] };
});

/** Party bunting between chapters: a sagging line of pennants that sways in the breeze. */
export default function BuntingDivider() {
  const reduced = useReducedMotion();

  return (
    <svg className="kb-bunting" viewBox="0 0 240 56" aria-hidden="true">
      <motion.path
        className="kb-bunting-line"
        d="M4 4 Q120 50 236 4"
        initial={{ pathLength: reduced ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />
      {FLAGS.map((flag, i) => (
        <motion.g
          key={flag.x}
          initial={reduced ? false : { opacity: 0, y: -10, rotate: -25 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ type: "spring", stiffness: 180, damping: 9, delay: 0.35 + i * 0.07 }}
          style={{ transformOrigin: `${flag.x}px ${flag.y}px` }}
        >
          <path className="kb-bunting-flag" style={{ animationDelay: `${i * -0.35}s`, transformOrigin: `${flag.x}px ${flag.y}px` }} d={`M${flag.x - 8} ${flag.y - 1} L${flag.x + 8} ${flag.y - 1} L${flag.x} ${flag.y + 17} Z`} fill={flag.color} />
        </motion.g>
      ))}
    </svg>
  );
}
