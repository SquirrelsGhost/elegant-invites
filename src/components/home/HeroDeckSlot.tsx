// Needs Framer Motion springs to deal each suite card into its place in the fanned deck
"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export type DeckSlot = "front" | "right" | "left" | "back";

interface HeroDeckSlotProps {
  slot: DeckSlot;
  order: number;
  dealt: boolean;
  pickLabel: string;
  onPick: () => void;
  children: ReactNode;
}

const SLOT_POSE: Record<DeckSlot, { x: string; y: number; rotate: number; scale: number; opacity: number }> = {
  front: { x: "0%", y: 0, rotate: 0, scale: 1, opacity: 1 },
  right: { x: "19%", y: 16, rotate: 7, scale: 0.9, opacity: 0.72 },
  left: { x: "-19%", y: 16, rotate: -7, scale: 0.9, opacity: 0.72 },
  back: { x: "0%", y: 34, rotate: 0, scale: 0.8, opacity: 0 },
};

const SLOT_Z: Record<DeckSlot, number> = { front: 30, right: 20, left: 20, back: 10 };

export default function HeroDeckSlot({ slot, order, dealt, pickLabel, onPick, children }: HeroDeckSlotProps) {
  const isFront = slot === "front";
  const isSide = slot === "left" || slot === "right";

  return (
    <motion.div
      initial={{ x: "0%", y: 150, rotate: order % 2 === 0 ? -10 : 10, scale: 0.82, opacity: 0 }}
      animate={SLOT_POSE[slot]}
      transition={{
        type: "spring",
        stiffness: dealt ? 150 : 90,
        damping: dealt ? 21 : 17,
        delay: dealt ? 0 : 0.45 + order * 0.13,
      }}
      style={{ zIndex: SLOT_Z[slot] }}
      className="relative [grid-area:1/1]"
    >
      <div className={`h-full [perspective:1200px] ${isFront ? "hx-float" : ""}`} inert={!isFront}>
        {children}
      </div>
      {isSide && (
        <button
          type="button"
          onClick={onPick}
          aria-label={pickLabel}
          className="absolute inset-0 cursor-pointer rounded-[2.25rem]"
        />
      )}
    </motion.div>
  );
}
