// Needs scroll-linked motion values: the names drift up while the valley sinks away below
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FairyChimneys from "@/components/invite/balloon/FairyChimneys";
import HotAirBalloon from "@/components/invite/balloon/HotAirBalloon";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface BalloonHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  monogram: string;
  scrollCue: string;
  play: boolean;
  /** True once the prelude balloon has arrived: the hero balloon takes over in the same spot. */
  landed: boolean;
}

export default function BalloonHero({ hostsLine, headline, eyebrow, monogram, scrollCue, play, landed }: BalloonHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const rocksY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "38%"]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.3, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero kb-hero">
      <motion.div className="kb-hero-rocks" style={{ y: rocksY }} initial={{ opacity: 0 }} animate={play ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 1.6, delay: 1.8 }}>
        <FairyChimneys tone="dawn" />
      </motion.div>

      <motion.div className="vc-hero-inner kb-hero-inner" style={{ y, opacity }}>
        <div className="kb-hero-balloon" data-landed={landed} data-kb-hero-balloon>
          <span className="kb-hero-rig">
            <HotAirBalloon scheme="coral" flame plate />
            <span className="kb-mono font-editorial">{monogram}</span>
          </span>
        </div>

        <motion.p className="vc-eyebrow kb-eyebrow" {...fade(2.5)}>
          {eyebrow}
        </motion.p>

        <h1 className="vc-names kb-names font-editorial">
          {names.length === 2 ? (
            <>
              <VelvetLetters text={names[0]} play={play} delay={2.7} className="vc-foil vc-name" />
              <motion.span className="vc-amp kb-amp" {...fade(3.2)}>
                &amp;
              </motion.span>
              <VelvetLetters text={names[1]} play={play} delay={3.3} className="vc-foil vc-name" />
            </>
          ) : (
            <VelvetLetters text={hostsLine} play={play} delay={2.7} className="vc-foil vc-name kb-name-single" />
          )}
        </h1>

        <motion.p className="vc-headline kb-headline font-editorial" {...fade(4)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="vc-scrollcue kb-scrollcue">
        <motion.div {...fade(4.6)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
