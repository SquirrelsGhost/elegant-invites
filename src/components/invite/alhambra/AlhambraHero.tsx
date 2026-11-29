// Needs scroll-linked motion values to let the arch and the names drift as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HangingLantern from "@/components/invite/alhambra/HangingLantern";
import MoorishArch from "@/components/invite/alhambra/MoorishArch";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface AlhambraHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

export default function AlhambraHero({ hostsLine, headline, eyebrow, scrollCue, play }: AlhambraHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-14%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero as-hero">
      <motion.div className="vc-hero-inner as-hero-inner" style={{ y, opacity }}>
        <div className="as-arch-wrap">
          <MoorishArch play={play} />
          <HangingLantern className="as-lantern-left" lit={play} delay={1.6} />
          <HangingLantern className="as-lantern-right" lit={play} delay={2.2} />
        </div>

        <motion.svg
          viewBox="-32 -32 64 64"
          className="as-crescent"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.5, rotate: -60 }}
          animate={play ? { opacity: 1, scale: 1, rotate: -24 } : { opacity: 0, scale: 0.5, rotate: -60 }}
          transition={{ duration: 2.2, ease: INVITE_EASE, delay: 0.7 }}
        >
          <path d="M0 -28A28 28 0 1 0 0 28A34 34 0 0 1 0 -28Z" />
        </motion.svg>

        <motion.p className="vc-eyebrow" {...fade(0.9)}>
          {eyebrow}
        </motion.p>

        <h1 className="vc-names font-editorial">
          {names.length === 2 ? (
            <>
              <VelvetLetters text={names[0]} play={play} delay={1.1} className="vc-foil vc-name" />
              <motion.span
                className="vc-amp"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={play ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1.6, ease: INVITE_EASE, delay: 1.8 }}
              >
                &amp;
              </motion.span>
              <VelvetLetters text={names[1]} play={play} delay={2} className="vc-foil vc-name" />
            </>
          ) : (
            <VelvetLetters text={hostsLine} play={play} delay={1.1} className="vc-foil vc-name vc-name-single" />
          )}
        </h1>

        <motion.p className="vc-headline font-editorial" {...fade(2.9)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="vc-scrollcue">
        <motion.div {...fade(3.7)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
