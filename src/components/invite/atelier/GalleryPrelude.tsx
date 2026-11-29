// Needs client state to walk guests through the gallery up to the framed invitation
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import GalleryRoomCanvas from "@/components/invite/atelier/GalleryRoomCanvas";
import { ENTER_SECONDS } from "@/components/invite/atelier/galleryRoomRenderer";

interface GalleryPreludeProps {
  monogram: string;
  eyebrow: string;
  dateLabel: string;
  openLabel: string;
  onReveal: () => void;
  onDone: () => void;
}

type Stage = "idle" | "entering";

/** Opening act: an empty white gallery. One tap walks the guest to the single framed piece on the far wall. */
export default function GalleryPrelude({ monogram, eyebrow, dateLabel, openLabel, onReveal, onDone }: GalleryPreludeProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const plateRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (stage === "idle") return;
    const reveal = window.setTimeout(onReveal, reduced ? 0 : ENTER_SECONDS * 720);
    const done = window.setTimeout(onDone, reduced ? 500 : ENTER_SECONDS * 1000);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(done);
    };
  }, [stage, reduced, onReveal, onDone]);

  return (
    <motion.div className="am-prelude" data-stage={stage} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      <GalleryRoomCanvas entering={stage === "entering"} plateRef={plateRef} />
      <div ref={plateRef} className="am-plate" aria-hidden="true">
        <span className="am-plate-mono">{monogram}</span>
      </div>
      <p className="am-prelude-note am-prelude-top">{eyebrow}</p>
      <button type="button" className="am-enter" aria-label={openLabel} disabled={stage !== "idle"} onClick={() => setStage("entering")} />
      <p className="am-prelude-note am-prelude-caption">
        <span>{openLabel}</span>
        <span className="am-dim">{dateLabel}</span>
      </p>
    </motion.div>
  );
}
