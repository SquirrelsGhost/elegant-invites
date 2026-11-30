// Needs scroll progress to push the guest's eye through the keyhole into the salon
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import KeyholeDoor from "@/components/invite/soiree/KeyholeDoor";
import SalonVista from "@/components/invite/soiree/SalonVista";

interface KeyholeSceneProps {
  chapter: string;
  peek: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  actions: ReactNode;
}

const ZOOM = 20;
const span = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

/** The venue behind a closed door: scrolling carries the view through the keyhole until the candlelit salon fills the screen. */
export default function KeyholeScene({ chapter, peek, venueName, venueAddress, venueCity, actions }: KeyholeSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const doorScale = useTransform(scrollYProgress, (p) => ZOOM ** span(p, 0.06, 0.68));
  const doorOpacity = useTransform(scrollYProgress, (p) => 1 - span(p, 0.48, 0.66));
  const doorVisibility = useTransform(scrollYProgress, (p) => (p >= 0.68 ? "hidden" : "visible"));
  const vistaScale = useTransform(scrollYProgress, (p) => 1.18 - 0.18 * span(p, 0.06, 0.8));
  const introOpacity = useTransform(scrollYProgress, (p) => 1 - span(p, 0.04, 0.18));
  const venueOpacity = useTransform(scrollYProgress, (p) => span(p, 0.64, 0.82));
  const venueY = useTransform(scrollYProgress, (p) => 32 * (1 - span(p, 0.64, 0.82)));
  const venueEvents = useTransform(scrollYProgress, (p) => (p > 0.68 ? "auto" : "none"));

  return (
    <section ref={ref} className={`sn-keyhole${reduced ? " sn-keyhole-still" : ""}`}>
      <div className="sn-keyhole-stick">
        <motion.div className="sn-vista-wrap" style={reduced ? undefined : { scale: vistaScale }}>
          <SalonVista />
        </motion.div>

        {!reduced && (
          <motion.div className="sn-door-wrap" style={{ scale: doorScale, opacity: doorOpacity, visibility: doorVisibility }}>
            <KeyholeDoor />
          </motion.div>
        )}
        {!reduced && (
          <motion.div className="sn-keyhole-intro" style={{ opacity: introOpacity }}>
            <p className="vc-chapter">{chapter}</p>
            <p className="sn-peek">
              <span>{peek}</span>
              <i aria-hidden="true" />
            </p>
          </motion.div>
        )}

        <motion.div className="sn-venue" style={reduced ? undefined : { opacity: venueOpacity, y: venueY, pointerEvents: venueEvents }}>
          <p className="vc-chapter">{chapter}</p>
          <h2 className="vc-title vc-foil font-editorial">{venueName}</h2>
          <p className="vc-eyebrow vc-eyebrow-dim mt-5">{[venueAddress, venueCity].filter(Boolean).join(" · ")}</p>
          {actions}
        </motion.div>
      </div>
    </section>
  );
}
