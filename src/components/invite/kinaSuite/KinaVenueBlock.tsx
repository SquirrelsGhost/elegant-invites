// Needs scroll progress to drive the line drawing above the venue
"use client";

import { useRef, type ComponentType, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll, type MotionValue } from "framer-motion";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface KinaVenueBlockProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  swatches: readonly string[];
  actions: ReactNode;
  Art: ComponentType<{ progress: MotionValue<number> }>;
  titleClassName?: string;
}

/** Venue chapter shared by the kına experiences; each theme supplies its own line drawing and colours. */
export default function KinaVenueBlock(props: KinaVenueBlockProps) {
  const { Art } = props;
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.05"] });

  return (
    <section ref={ref} className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{props.chapter}</p>
      </InviteReveal>

      <Art progress={reduced ? complete : scrollYProgress} />

      <InviteReveal blur>
        <h2 className={`vc-title font-editorial ${props.titleClassName ?? "vc-foil"}`}>{props.venueName}</h2>
        <p className="vc-eyebrow vc-eyebrow-dim mt-5">{[props.venueAddress, props.venueCity].filter(Boolean).join(" · ")}</p>
      </InviteReveal>

      <InviteReveal>{props.actions}</InviteReveal>

      {props.dressCode && (
        <InviteReveal className="mt-20">
          <p className="vc-chapter">{props.dressCodeLabel}</p>
          <p className="font-editorial mt-5 text-3xl italic sm:text-4xl">{props.dressCode}</p>
          <div className="mt-7 flex justify-center gap-3" aria-hidden="true">
            {props.swatches.map((hex) => (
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
