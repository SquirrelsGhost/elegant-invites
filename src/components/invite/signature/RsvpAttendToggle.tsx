// Needs Framer Motion shared layout to glide the selection pill between answers
"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RsvpAttendToggleProps {
  attending: boolean;
  yesLabel: string;
  noLabel: string;
  groupLabel: string;
  onChange: (attending: boolean) => void;
}

export default function RsvpAttendToggle({ attending, yesLabel, noLabel, groupLabel, onChange }: RsvpAttendToggleProps) {
  const pillId = useId();
  const reduced = useReducedMotion();
  const options = [
    { value: true, label: yesLabel },
    { value: false, label: noLabel },
  ];

  return (
    <div role="radiogroup" aria-label={groupLabel} className="inv-toggle">
      {options.map((opt) => {
        const active = attending === opt.value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
          >
            {active && (
              <motion.span
                layoutId={pillId}
                className="inv-toggle-pill"
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
