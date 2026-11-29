// Needs scroll progress to drive the courtyard drawing
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import { ALHAMBRA_SWATCHES } from "@/components/invite/alhambra/alhambraPalette";
import CourtyardLineArt from "@/components/invite/alhambra/CourtyardLineArt";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface AlhambraVenueSceneProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  actions: ReactNode;
}

export default function AlhambraVenueScene(props: AlhambraVenueSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.02"] });

  return (
    <section ref={ref} className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{props.chapter}</p>
      </InviteReveal>

      <CourtyardLineArt progress={reduced ? complete : scrollYProgress} />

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
            {ALHAMBRA_SWATCHES.map((hex) => (
              <span key={hex} className="vc-swatch as-swatch" style={{ backgroundColor: hex }} />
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
