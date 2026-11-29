// Needs client state to fire the burner, lift off and carry the balloon up to its place in the hero
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import FairyChimneys from "@/components/invite/balloon/FairyChimneys";
import HotAirBalloon from "@/components/invite/balloon/HotAirBalloon";
import SkyCloud from "@/components/invite/balloon/SkyCloud";

interface BalloonPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "ignite" | "ascent";
type Flight = { x: number; y: number; scale: number };

const IGNITE_MS = 950;
const ASCENT_SECONDS = 3.7;

/** Opening act: before dawn a balloon glows in the valley. A tap fires the burner; it lifts off through the clouds into the morning. */
export default function BalloonPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: BalloonPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const [flight, setFlight] = useState<Flight | null>(null);
  const balloonRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const next = window.setTimeout(
      () => {
        if (stage !== "ignite") return onDone();
        const from = balloonRef.current?.getBoundingClientRect();
        const to = document.querySelector("[data-kb-hero-balloon]")?.getBoundingClientRect();
        if (from && to && !reduced) {
          setFlight({
            x: to.left + to.width / 2 - (from.left + from.width / 2),
            y: to.top + to.height / 2 - (from.top + from.height / 2),
            scale: to.width / (balloonRef.current?.offsetWidth || from.width),
          });
        }
        setStage("ascent");
        onReveal();
      },
      stage === "ignite" ? (reduced ? 0 : IGNITE_MS) : reduced ? 500 : ASCENT_SECONDS * 1000,
    );
    return () => window.clearTimeout(next);
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="kb-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <div className="kb-pre-sky">
        <span className="kb-stars" />
        <span className="kb-stars kb-stars-b" />
      </div>
      <div className="kb-pre-ground">
        <FairyChimneys tone="night" />
      </div>
      <div className="kb-pre-clouds" aria-hidden="true">
        {["a", "b", "c", "d", "e"].map((name) => (
          <SkyCloud key={name} className={`kb-bank kb-bank-${name}`} />
        ))}
      </div>
      <span className="kb-wash" aria-hidden="true" />

      <div className="kb-prelude-center">
        <p className="kb-pre-text kb-pre-eyebrow">{eyebrow}</p>
        <motion.button
          ref={balloonRef}
          type="button"
          className="kb-pre-balloon"
          aria-label={openLabel}
          disabled={stage !== "idle"}
          onClick={() => setStage("ignite")}
          animate={flight ?? { x: 0, y: 0, scale: 1 }}
          transition={{ duration: ASCENT_SECONDS - 0.35, ease: [0.5, 0, 0.18, 1] }}
        >
          <span className="kb-pre-glow" aria-hidden="true" />
          <span className="kb-pre-rig">
            <HotAirBalloon scheme="coral" flame plate />
            <span className="kb-mono font-editorial">{monogram}</span>
          </span>
        </motion.button>
        <p className="kb-pre-text kb-hint">
          <span>{openLabel}</span>
          <span className="kb-hint-date">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
