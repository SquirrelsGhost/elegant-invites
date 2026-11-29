// Needs Framer Motion to bring the step in focus while it is the active chapter
"use client";

import { motion } from "framer-motion";

interface JourneyStepItemProps {
  num: string;
  title: string;
  desc: string;
  active: boolean;
  reached: boolean;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function JourneyStepItem({ num, title, desc, active, reached }: JourneyStepItemProps) {
  return (
    <li className="relative flex min-h-[44svh] items-center pl-11 md:min-h-[62vh] md:pl-16">
      <motion.span
        aria-hidden="true"
        animate={{
          scale: active ? 1.5 : 1,
          rotate: active ? 225 : 45,
          backgroundColor: reached ? "var(--accent)" : "var(--bg)",
        }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="absolute left-0 top-1/2 -mt-[5px] h-[11px] w-[11px] border border-[var(--accent)]"
      />
      <motion.div
        animate={{ opacity: active ? 1 : 0.3, x: active ? 0 : -10 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
      >
        <span className="font-editorial block text-6xl font-light italic leading-none text-[var(--accent)] md:text-7xl">
          {num}
        </span>
        <h3 className="font-editorial mt-4 text-3xl font-semibold leading-tight text-[var(--ink)] md:text-[2.6rem]">
          {title}
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">{desc}</p>
      </motion.div>
    </li>
  );
}
