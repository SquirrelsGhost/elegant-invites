// Needs scroll-linked motion values and a timed entrance for the rider
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import PuppetPrinceHorse from "@/components/invite/perde/PuppetPrinceHorse";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface PerdeHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

export default function PerdeHero({ hostsLine, headline, eyebrow, scrollCue, play }: PerdeHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const ride = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "70%"]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 1.3, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero hp-hero">
      <motion.div className="vc-hero-inner hp-hero-inner" style={{ y, opacity }}>
        <motion.div className="hp-hero-rider" style={{ x: ride }}>
          <motion.div
            initial={{ x: reduced ? 0 : "-110vw" }}
            animate={play ? { x: 0 } : { x: reduced ? 0 : "-110vw" }}
            transition={{ duration: 2.4, ease: [0.2, 0.7, 0.2, 1], delay: 3 }}
          >
            <PuppetPrinceHorse className="hp-gallop" />
          </motion.div>
          <span className="hp-hero-ground" aria-hidden="true" />
        </motion.div>

        <motion.p className="vc-eyebrow hp-eyebrow" {...fade(3.4)}>
          {eyebrow}
        </motion.p>

        <h1 className="vc-names hp-names font-editorial">
          {names.length === 2 ? (
            <>
              <VelvetLetters text={names[0]} play={play} delay={3.6} className="vc-foil vc-name" />
              <motion.span className="vc-amp hp-amp" {...fade(4.1)}>
                &amp;
              </motion.span>
              <VelvetLetters text={names[1]} play={play} delay={4.2} className="vc-foil vc-name" />
            </>
          ) : (
            <VelvetLetters text={hostsLine} play={play} delay={3.6} className="vc-foil vc-name hp-name-single" />
          )}
        </h1>

        <motion.p className="vc-headline hp-headline font-editorial" {...fade(4.9)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="vc-scrollcue">
        <motion.div {...fade(5.5)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
