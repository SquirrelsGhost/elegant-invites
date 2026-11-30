// Needs IntersectionObserver-driven Framer Motion to reveal sections as guests scroll
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface InviteRevealProps {
  children: ReactNode;
  delay?: number;
  blur?: boolean;
  className?: string;
}

export default function InviteReveal({ children, delay = 0, blur = false, className }: InviteRevealProps) {
  const reduced = useReducedMotion();
  const hidden = blur ? { opacity: 0, y: 24, scale: 0.985 } : { opacity: 0, y: 20 };
  const shown = blur ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={reduced ? false : hidden}
      whileInView={shown}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease: INVITE_EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
