// Needs a scroll-linked motion value so the gold vines grow around the numeral as guests scroll
"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface IlluminatedPanelProps {
  day: string;
  /** 0 to 1 while the date scene crosses the viewport. */
  progress: MotionValue<number>;
}

const VINE = "M22 22 C24 58 42 80 64 71 C82 63 80 40 64 37 C52 35 45 46 52 53 M22 22 C58 24 80 42 71 64";
const LEAVES = "M31 52 q-11 6 -6 19 q11 -7 6 -19 Z M52 31 q6 -11 19 -6 q-7 11 -19 6 Z M40 88 q-4 12 6 19 q5 -11 -6 -19 Z";
const QUADRANTS = ["", "translate(200 0) scale(-1 1)", "translate(0 200) scale(1 -1)", "translate(200 200) scale(-1 -1)"] as const;

/** The day as an illuminated initial: a lapis field ruled in gold, with vines that grow in from the four corners. */
export default function IlluminatedPanel({ day, progress }: IlluminatedPanelProps) {
  const grow = useTransform(progress, [0.12, 0.5], [0, 1]);
  const bloom = useTransform(progress, [0.42, 0.56], [0, 1]);
  const numeral = useTransform(progress, [0.1, 0.42], [0.82, 1]);

  return (
    <div className="sf-panel">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <rect className="sf-panel-rule" x="5" y="5" width="190" height="190" rx="3" />
        <rect className="sf-panel-rule sf-panel-rule-fine" x="12" y="12" width="176" height="176" rx="2" />
        {QUADRANTS.map((transform) => (
          <g key={transform || "tl"} transform={transform || undefined}>
            <motion.path className="sf-panel-vine" d={VINE} style={{ pathLength: grow }} />
            <motion.path className="sf-panel-leaf" d={LEAVES} style={{ opacity: bloom }} />
            <motion.circle className="sf-panel-bud" cx="52" cy="53" r="4" style={{ scale: bloom, transformOrigin: "52px 53px" }} />
            <motion.circle className="sf-panel-pip" cx="100" cy="24" r="2.4" style={{ opacity: bloom }} />
          </g>
        ))}
        <motion.path className="sf-panel-vine" d="M100 24 C92 34 108 42 100 52 M100 176 C92 166 108 158 100 148 M24 100 C34 92 42 108 52 100 M176 100 C166 92 158 108 148 100" style={{ pathLength: grow }} />
      </svg>
      <motion.span className="sf-panel-day font-editorial" style={{ scale: numeral }}>
        {day}
      </motion.span>
      <span className="sf-panel-sheen" aria-hidden="true" />
    </div>
  );
}
