// Needs Framer Motion to kindle the lantern when the invitation opens or the lantern scrolls into view
"use client";

import { motion, useReducedMotion } from "framer-motion";

interface HangingLanternProps {
  className?: string;
  /** true / false to switch the light, "view" to kindle it when it scrolls into view. */
  lit: boolean | "view";
  delay?: number;
}

/** A pierced brass lantern; its light is a blurred flame plus a wide halo. */
export default function HangingLantern({ className, lit, delay = 0 }: HangingLanternProps) {
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 1.4, delay: reduced ? 0 : delay, ease: "easeOut" as const };
  const light =
    lit === "view"
      ? { initial: { opacity: 0.08 }, whileInView: { opacity: 1 }, viewport: { once: true, margin: "0px 0px -18% 0px" }, transition }
      : { initial: { opacity: 0.08 }, animate: { opacity: lit ? 1 : 0.08 }, transition };

  return (
    <span className={`as-lantern ${className ?? ""}`} aria-hidden="true">
      <motion.span className="as-lantern-halo" {...light} />
      <svg viewBox="0 0 60 140" className="as-lantern-body">
        <motion.ellipse className="as-lantern-flame" cx="30" cy="68" rx="15" ry="30" {...light} />
        <circle className="as-lantern-line" cx="30" cy="6" r="4" />
        <path className="as-lantern-metal" d="M30 10C20 14 16 22 14 30H46C44 22 40 14 30 10Z" />
        <path className="as-lantern-line" d="M14 30L8 62L18 104H42L52 62L46 30Z" />
        <path className="as-lantern-rib" d="M30 30V104M22 30L19 62L24 104M38 30L41 62L36 104M8 62H52" />
        <path className="as-lantern-pierce" d="M30 40l3.5 6l-3.5 6l-3.5-6ZM30 76l3.5 6l-3.5 6l-3.5-6ZM15.5 50l2.5 4.5l-2.5 4.5l-2.5-4.5ZM44.5 50l2.5 4.5l-2.5 4.5l-2.5-4.5ZM24.5 60l2 3.5l-2 3.5l-2-3.5ZM35.5 60l2 3.5l-2 3.5l-2-3.5Z" />
        <path className="as-lantern-metal" d="M18 104L24 116H36L42 104Z" />
        <path className="as-lantern-line" d="M30 116V126" />
        <circle className="as-lantern-metal" cx="30" cy="130" r="3.2" />
      </svg>
    </span>
  );
}
