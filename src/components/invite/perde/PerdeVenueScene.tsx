// Needs scroll progress so the mansion is pushed up onto the screen from below
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import YaliSilhouette from "@/components/invite/perde/YaliSilhouette";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface PerdeVenueSceneProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  actions: ReactNode;
}

export default function PerdeVenueScene(props: PerdeVenueSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["45%", "0%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-5, 0]);

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{props.chapter}</p>
      </InviteReveal>

      <div ref={ref} className="hp-venue-stage" aria-hidden="true">
        <motion.div style={{ y, rotate }}>
          <YaliSilhouette />
        </motion.div>
      </div>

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
  );
}
