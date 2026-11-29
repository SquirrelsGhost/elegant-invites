// Needs scroll progress to drive the skyline drawing
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import { KINA_SWATCHES } from "@/components/invite/kina/kinaPalette";
import SultanahmetSkyline from "@/components/invite/kina/SultanahmetSkyline";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface KinaVenueSceneProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  actions: ReactNode;
}

export default function KinaVenueScene(props: KinaVenueSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.05"] });

  return (
    <section ref={ref} className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{props.chapter}</p>
      </InviteReveal>

      <SultanahmetSkyline progress={reduced ? complete : scrollYProgress} />

      <InviteReveal blur>
        <h2 className="vc-title vc-foil font-editorial">{props.venueName}</h2>
        <p className="vc-eyebrow vc-eyebrow-dim mt-5">{[props.venueAddress, props.venueCity].filter(Boolean).join(" · ")}</p>
      </InviteReveal>

      <InviteReveal>{props.actions}</InviteReveal>

      {props.dressCode && (
        <InviteReveal className="mt-20">
          <p className="vc-chapter">{props.dressCodeLabel}</p>
          <p className="font-editorial mt-5 text-3xl italic sm:text-4xl">{props.dressCode}</p>
          <div className="mt-7 flex justify-center gap-3" aria-hidden="true">
            {KINA_SWATCHES.map((hex) => (
              <span key={hex} className="vc-swatch" style={{ backgroundColor: hex }} />
            ))}
          </div>
        </InviteReveal>
      )}
      {props.note && (
        <InviteReveal>
          <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed opacity-70">{props.note}</p>
        </InviteReveal>
      )}
    </section>
  );
}
