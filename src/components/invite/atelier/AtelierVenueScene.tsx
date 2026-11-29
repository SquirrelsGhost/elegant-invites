// Needs scroll progress to drive the elevation drawing
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import AtelierSectionHead from "@/components/invite/atelier/AtelierSectionHead";
import LoftElevation from "@/components/invite/atelier/LoftElevation";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface AtelierVenueSceneProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  actions: ReactNode;
}

export default function AtelierVenueScene(props: AtelierVenueSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.05"] });

  return (
    <section ref={ref} className="am-section">
      <AtelierSectionHead index="02" label={props.chapter} />

      <InviteReveal blur>
        <h2 className="am-title">{props.venueName}</h2>
        <p className="am-label mt-4">{[props.venueAddress, props.venueCity].filter(Boolean).join(" · ")}</p>
      </InviteReveal>

      <LoftElevation progress={reduced ? complete : scrollYProgress} />

      <InviteReveal className="am-actions">{props.actions}</InviteReveal>

      <div className="am-notes">
        {props.dressCode && (
          <InviteReveal>
            <p className="am-label am-dim">{props.dressCodeLabel}</p>
            <p className="am-note-value">{props.dressCode}</p>
          </InviteReveal>
        )}
        {props.note && (
          <InviteReveal delay={0.1}>
            <p className="am-label am-dim">Nota bene</p>
            <p className="am-note-text">{props.note}</p>
          </InviteReveal>
        )}
      </div>
    </section>
  );
}
