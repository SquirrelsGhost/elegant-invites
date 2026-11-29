// Needs Framer Motion whileInView for staggered editorial schedule item choreography
"use client";

import { motion } from "framer-motion";
import type { InvitationPalette, InvitationScheduleItem } from "@/types/invite.types";

interface EventTimelineSectionProps {
  title: string;
  schedule: readonly InvitationScheduleItem[];
  palette: InvitationPalette;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function EventTimelineSection({ title, schedule, palette }: EventTimelineSectionProps) {
  if (schedule.length === 0) return null;

  return (
    <div className="mt-8 border-t pt-7" style={{ borderColor: palette.border }}>
      <h2 className="font-editorial text-center text-2xl font-semibold sm:text-3xl" style={{ color: palette.ink }}>
        {title}
      </h2>

      <div className="relative mt-6 pl-6">
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-[9px] top-4 w-px"
          style={{ backgroundColor: `${palette.accent}55` }}
        />

        <ol className="space-y-4">
          {schedule.map((item, idx) => (
            <motion.li
              key={`${item.time}-${idx}`}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EDITORIAL_EASE }}
              className="group relative rounded-2xl border px-4 py-3.5 transition-colors duration-300"
              style={{
                borderColor: palette.border,
                backgroundColor: `${palette.accent}06`,
              }}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[20px] top-5 h-2.5 w-2.5 rotate-45 border transition-transform duration-300 group-hover:scale-125"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: palette.accent,
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold" style={{ color: palette.ink }}>
                  {item.title}
                </p>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
                  style={{ backgroundColor: `${palette.accent}20`, color: palette.accent }}
                >
                  {item.time}
                </span>
              </div>

              {item.subtitle && (
                <p className="mt-1 text-xs leading-relaxed opacity-75" style={{ color: palette.ink }}>
                  {item.subtitle}
                </p>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
