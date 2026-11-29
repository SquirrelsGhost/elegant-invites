// Needs scroll progress so the valley rises into its frame as the chapter arrives
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FairyChimneys from "@/components/invite/balloon/FairyChimneys";
import HotAirBalloon from "@/components/invite/balloon/HotAirBalloon";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface BalloonVenueSceneProps {
  chapter: string;
  venueName: string;
  venueAddress: string;
  venueCity: string;
  dressCodeLabel: string;
  dressCode: string;
  note: string;
  actions: ReactNode;
}

export default function BalloonVenueScene(props: BalloonVenueSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rocksY = useTransform(scrollYProgress, [0, 0.55], reduced ? ["0%", "0%"] : ["24%", "0%"]);
  const sunY = useTransform(scrollYProgress, [0, 0.7], reduced ? ["0%", "0%"] : ["70%", "-10%"]);
  const leftY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["60%", "-90%"]);
  const rightY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["110%", "-40%"]);

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{props.chapter}</p>
      </InviteReveal>

      <div ref={ref} className="kb-valley" aria-hidden="true">
        <motion.span className="kb-valley-sun" style={{ y: sunY }} />
        <motion.span className="kb-valley-balloon kb-valley-balloon-left" style={{ y: leftY }}>
          <HotAirBalloon scheme="teal" />
        </motion.span>
        <motion.span className="kb-valley-balloon kb-valley-balloon-right" style={{ y: rightY }}>
          <HotAirBalloon scheme="mustard" />
        </motion.span>
        <motion.div className="kb-valley-rocks" style={{ y: rocksY }}>
          <FairyChimneys tone="lit" />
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
