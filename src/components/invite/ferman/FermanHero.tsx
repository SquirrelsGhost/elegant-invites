// Needs scroll-linked motion values so the emblem and the name drift apart as the decree is read
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import TughraMark from "@/components/invite/ferman/TughraMark";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface FermanHeroProps {
  hostsLine: string;
  headline: string;
  decree: string;
  scrollCue: string;
  play: boolean;
}

export default function FermanHero({ hostsLine, headline, decree, scrollCue, play }: FermanHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-16%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const markY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "28%"]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 1.3, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero sf-hero">
      <motion.div className="vc-hero-inner sf-hero-inner" style={{ y, opacity }}>
        <motion.div className="sf-tughra-wrap" style={{ y: markY }}>
          <span className="sf-tughra-glow" aria-hidden="true" />
          <TughraMark play={play} delay={0.5} />
        </motion.div>

        <motion.p className="sf-decree" {...fade(1.9)}>
          <i aria-hidden="true" />
          {decree}
          <i aria-hidden="true" />
        </motion.p>

        <h1 className="vc-names sf-names font-editorial">
          {names.length === 2 ? (
            <>
              <VelvetLetters text={names[0]} play={play} delay={2.1} className="vc-foil vc-name" />
              <motion.span className="vc-amp sf-amp" {...fade(2.7)}>
                &amp;
              </motion.span>
              <VelvetLetters text={names[1]} play={play} delay={2.9} className="vc-foil vc-name" />
            </>
          ) : (
            <VelvetLetters text={hostsLine} play={play} delay={2.1} className="vc-foil vc-name sf-name-single" />
          )}
        </h1>

        <motion.p className="vc-headline sf-headline font-editorial" {...fade(3.6)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="vc-scrollcue">
        <motion.div {...fade(4.3)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
