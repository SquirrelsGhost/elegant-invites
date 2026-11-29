// Needs client state to crack the obsidian with gold veins and then shatter it
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ObsidianShatterCanvas from "@/components/invite/obsidian/ObsidianShatterCanvas";
import { CRACK_SECONDS, SHATTER_SECONDS } from "@/components/invite/obsidian/obsidianShatterRenderer";

interface ObsidianPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "cracking" | "shattering";

/** Opening act: a slab of black obsidian sealed by a gold ring; a tap veins it with gold and breaks it open. */
export default function ObsidianPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: ObsidianPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "cracking") {
          setStage("shattering");
          onReveal();
        } else onDone();
      },
      stage === "cracking" ? (reduced ? 0 : CRACK_SECONDS * 1000) : reduced ? 500 : SHATTER_SECONDS * 1000,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="og-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <ObsidianShatterCanvas cracking={stage !== "idle"} />

      <div className="og-prelude-center">
        <p className="vc-eyebrow">{eyebrow}</p>
        <button type="button" className="og-ring" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("cracking")}>
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <linearGradient id="og-band" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8f6b33" />
                <stop offset="0.3" stopColor="#f6e6bd" />
                <stop offset="0.55" stopColor="#c9a465" />
                <stop offset="0.8" stopColor="#fff7e1" />
                <stop offset="1" stopColor="#8f6b33" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="108" r="72" fill="none" stroke="url(#og-band)" strokeWidth="7" />
            <circle cx="100" cy="108" r="63" fill="none" stroke="#c9a465" strokeWidth="0.8" opacity="0.6" />
            <g className="og-gem">
              <path d="M84 30 L92 20 H108 L116 30 L100 48Z" fill="#fff7e1" />
              <path d="M84 30 H116 M92 20 L96 30 L100 48 L104 30 L108 20" fill="none" stroke="#b08a48" strokeWidth="0.9" />
            </g>
          </svg>
          <span className="og-ring-mono vc-foil font-editorial">{monogram}</span>
        </button>
        <p className="og-hint">
          <span>{openLabel}</span>
          <span className="vc-eyebrow vc-eyebrow-dim">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
