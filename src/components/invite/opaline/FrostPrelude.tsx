// Needs client state and a per-frame mask radius to clear the frosted glass from the lens outwards
"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";

interface FrostPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "clearing";

const CLEAR_SECONDS = 2;

/** Opening act: the invitation waits behind frosted glass; a tap on the lens clears the pane in a widening circle with a prism rim. */
export default function FrostPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: FrostPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage !== "clearing") return;
    const root = rootRef.current;
    const lens = lensRef.current;
    if (!root || !lens || reduced) {
      const done = window.setTimeout(onDone, 400);
      return () => window.clearTimeout(done);
    }
    const box = lens.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const start = box.width / 2;
    const end = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) + 60;
    root.style.setProperty("--cx", `${cx.toFixed(1)}px`);
    root.style.setProperty("--cy", `${cy.toFixed(1)}px`);
    root.style.setProperty("--d", `${(start * 2).toFixed(1)}px`);
    const controls = animate(start, end, {
      duration: CLEAR_SECONDS,
      ease: [0.6, 0, 0.2, 1],
      onUpdate: (radius) => {
        root.style.setProperty("--r", `${radius.toFixed(1)}px`);
        root.style.setProperty("--s", (radius / start).toFixed(3));
        root.style.setProperty("--o", (1 - ((radius - start) / (end - start)) ** 2).toFixed(3));
      },
      onComplete: onDone,
    });
    return () => controls.stop();
  }, [stage, reduced, onDone]);

  function open() {
    setStage("clearing");
    onReveal();
  }

  return (
    <motion.div ref={rootRef} className="oa-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <div className="oa-frost" aria-hidden="true" />
      <span className="oa-frost-rim" aria-hidden="true" />

      <div className="oa-prelude-center">
        <p className="oa-pill">{eyebrow}</p>
        <button ref={lensRef} type="button" className="oa-lens" aria-label={openLabel} disabled={stage !== "idle"} onClick={open}>
          <span className="oa-lens-rim" aria-hidden="true" />
          <span className="oa-lens-pulse" aria-hidden="true" />
          <span className="oa-lens-mono font-editorial">{monogram}</span>
        </button>
        <p className="oa-prelude-hint">
          <span>{openLabel}</span>
          <span className="oa-prelude-date">{dateLabel}</span>
        </p>
      </div>
    </motion.div>
  );
}
