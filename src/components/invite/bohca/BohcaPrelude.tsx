// Needs client state to unpin the brooch and then unfold the four corners of the cloth
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import BohcaBrooch from "@/components/invite/bohca/BohcaBrooch";
import BohcaFlap, { type BohcaSide } from "@/components/invite/bohca/BohcaFlap";
import SparkBurst from "@/components/invite/signature/SparkBurst";

interface BohcaPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "unpinning" | "opening";

const SIDES: readonly BohcaSide[] = ["left", "bottom", "right", "top"];
const UNPIN_MS = 750;
const UNFOLD_MS = 2500;

/** Opening act: an embroidered velvet bohça lies folded over the invitation; a tap unpins it and its corners unfold. */
export default function BohcaPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: BohcaPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage === "unpinning") {
          setStage("opening");
          onReveal();
        } else onDone();
      },
      stage === "unpinning" ? (reduced ? 0 : UNPIN_MS) : reduced ? 500 : UNFOLD_MS,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="zb-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      {SIDES.map((side) => (
        <BohcaFlap key={side} side={side} />
      ))}

      <div className="zb-prelude-center">
        <p className="vc-eyebrow">{eyebrow}</p>
        <button type="button" className="zb-brooch" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("unpinning")}>
          <span className="zb-brooch-halo" aria-hidden="true" />
          <span className="zb-brooch-turn">
            <BohcaBrooch />
            <span className="zb-brooch-mono font-editorial">{monogram}</span>
          </span>
          <SparkBurst active={stage !== "idle"} count={18} radius={130} />
        </button>
        <p className="zb-hint">
          <span>{openLabel}</span>
          <span className="vc-eyebrow vc-eyebrow-dim">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
