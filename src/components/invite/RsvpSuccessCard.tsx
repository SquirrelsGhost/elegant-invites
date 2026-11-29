// Needs Framer Motion seal celebration entrance when a guest completes an RSVP
"use client";

import { motion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import type { InvitationPalette } from "@/types/invite.types";

interface RsvpSuccessCardProps {
  message: string;
  palette: InvitationPalette;
  onReset: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function RsvpSuccessCard({ message, palette, onReset }: RsvpSuccessCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
      className="mt-8 rounded-3xl border p-7 text-center"
      style={{ borderColor: `${palette.accent}66`, backgroundColor: `${palette.accent}0D` }}
    >
      <motion.div
        initial={{ scale: 0.4, rotate: -25 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.08 }}
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border"
        style={{ backgroundColor: palette.accent, borderColor: palette.surface, color: "#FFFFFF" }}
      >
        <Check className="h-5 w-5" strokeWidth={2} />
      </motion.div>
      <p className="font-editorial mt-4 text-2xl font-semibold" style={{ color: palette.ink }}>
        {message}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70 transition-opacity hover:opacity-100"
        style={{ color: palette.accent }}
      >
        <RotateCcw className="h-3 w-3" strokeWidth={1.6} />
        RSVP
      </button>
    </motion.div>
  );
}
