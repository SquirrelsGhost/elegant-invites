// Needs scroll progress to drive the map on the glass card
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import { OPALINE_SWATCHES } from "@/components/invite/opaline/opalinePalette";
import VenuePulseMap from "@/components/invite/opaline/VenuePulseMap";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface OpalineVenueSceneProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  actions: ReactNode;
}

export default function OpalineVenueScene(props: OpalineVenueSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.1"] });

  return (
    <section ref={ref} className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{props.chapter}</p>
      </InviteReveal>

      <InviteReveal blur className="oa-venue-card">
        <VenuePulseMap progress={reduced ? complete : scrollYProgress} />
        <div className="oa-venue-body">
          <h2 className="vc-title vc-foil font-editorial">{props.venueName}</h2>
          <p className="oa-venue-address">{[props.venueAddress, props.venueCity].filter(Boolean).join(" · ")}</p>
          {props.actions}
        </div>
      </InviteReveal>

      {props.dressCode && (
        <InviteReveal className="mt-16">
          <p className="vc-chapter">{props.dressCodeLabel}</p>
          <p className="font-editorial mt-5 text-3xl sm:text-4xl">{props.dressCode}</p>
          <div className="mt-7 flex justify-center gap-3" aria-hidden="true">
            {OPALINE_SWATCHES.map((hex) => (
              <span key={hex} className="vc-swatch oa-swatch" style={{ backgroundColor: hex }} />
            ))}
          </div>
        </InviteReveal>
      )}
      {props.note && (
        <InviteReveal>
          <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed opacity-75">{props.note}</p>
        </InviteReveal>
      )}
    </section>
  );
}
