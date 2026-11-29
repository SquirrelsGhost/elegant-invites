// Needs scroll progress to drive the coastline drawing
"use client";

import { useRef, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import AmalfiCoastline from "@/components/invite/amalfi/AmalfiCoastline";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface AmalfiVenueSceneProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  actions: ReactNode;
}

/** Golden hour: the page warms towards sunset while the coast draws itself. */
export default function AmalfiVenueScene(props: AmalfiVenueSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const complete = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.05"] });

  return (
    <div className="ab-golden">
      <section ref={ref} className="vc-scene">
        <InviteReveal>
          <p className="vc-chapter">{props.chapter}</p>
        </InviteReveal>

        <AmalfiCoastline progress={reduced ? complete : scrollYProgress} />

        <InviteReveal blur>
          <h2 className="vc-title vc-foil font-editorial">{props.venueName}</h2>
          <p className="vc-eyebrow vc-eyebrow-dim mt-5">{[props.venueAddress, props.venueCity].filter(Boolean).join(" · ")}</p>
        </InviteReveal>

        <InviteReveal>{props.actions}</InviteReveal>

        {props.dressCode && (
          <InviteReveal className="mt-20">
            <p className="vc-chapter">{props.dressCodeLabel}</p>
            <p className="font-editorial mt-5 text-3xl italic sm:text-4xl">{props.dressCode}</p>
          </InviteReveal>
        )}
        {props.note && (
          <InviteReveal>
            <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed opacity-75">{props.note}</p>
          </InviteReveal>
        )}
      </section>
    </div>
  );
}
