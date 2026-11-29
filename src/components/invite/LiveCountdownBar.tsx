// Needs client timer and Framer Motion AnimatePresence for rolling countdown digits
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { InvitationPalette } from "@/types/invite.types";

interface LiveCountdownBarProps {
  eventDateIso: string;
  palette: InvitationPalette;
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    eventDay: string;
  };
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeRemaining(targetIso: string): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  if (!Number.isFinite(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const diff = Math.max(0, targetMs - Date.now());
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
    arrived: false,
  };
}

export default function LiveCountdownBar({ eventDateIso, palette, labels }: LiveCountdownBarProps) {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const sync = () => setParts(computeRemaining(eventDateIso));
    const timer = window.setInterval(sync, 1000);
    const immediate = window.setTimeout(sync, 0);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(immediate);
    };
  }, [eventDateIso]);

  if (!parts) return null;

  if (parts.arrived) {
    return (
      <div
        className="mt-6 rounded-2xl border px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.28em]"
        style={{ borderColor: `${palette.accent}55`, color: palette.accent }}
      >
        {labels.eventDay}
      </div>
    );
  }

  const cells = [
    { val: parts.days, label: labels.days },
    { val: parts.hours, label: labels.hours },
    { val: parts.minutes, label: labels.minutes },
    { val: parts.seconds, label: labels.seconds },
  ];

  return (
    <div className="mt-6 grid grid-cols-4 gap-2.5">
      {cells.map((cell) => {
        const formatted = String(cell.val).padStart(2, "0");
        return (
          <div
            key={cell.label}
            className="rounded-2xl p-[3px]"
            style={{
              backgroundColor: `${palette.accent}12`,
              boxShadow: `inset 0 0 0 1px ${palette.border}`,
            }}
          >
            <div
              className="overflow-hidden rounded-[13px] border px-1.5 py-2.5 text-center"
              style={{ borderColor: `${palette.accent}44`, backgroundColor: palette.surface }}
            >
              <div className="relative h-7 sm:h-8">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={formatted}
                    initial={{ y: -8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 8, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="font-editorial text-2xl font-semibold leading-none sm:text-3xl"
                    style={{ color: palette.ink }}
                  >
                    {formatted}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em]" style={{ color: palette.accent }}>
                {cell.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
