// Needs scroll-linked motion values to let the title and rosette drift as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import StarRosette from "@/components/invite/bosphorus/StarRosette";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface BosphorusHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

export default function BosphorusHero({ hostsLine, headline, eyebrow, scrollCue, play }: BosphorusHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const turn = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 60]);
  const moonY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "60%"]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero">
      <motion.span className="bi-moon" aria-hidden="true" style={{ y: moonY }} {...{ initial: { opacity: 0 }, animate: play ? { opacity: 1 } : {}, transition: { duration: 3, delay: 1 } }} />

      <motion.div className="vc-hero-inner bi-hero-inner" style={{ y, opacity }}>
        <motion.div
          className="bi-halo"
          aria-hidden="true"
          style={{ rotate: turn }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={play ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 3, ease: INVITE_EASE, delay: 0.5 }}
        >
          <StarRosette className="bi-halo-spin" rings={4} />
        </motion.div>

        <motion.p className="vc-eyebrow" {...fade(1)}>
          {eyebrow}
        </motion.p>

        <h1 className="vc-names font-editorial">
          {names.length === 2 ? (
            <>
              <VelvetLetters text={names[0]} play={play} delay={1.2} className="vc-foil vc-name" />
              <motion.span
                className="vc-amp"
                initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
                animate={play ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ duration: 1.6, ease: INVITE_EASE, delay: 1.9 }}
              >
                &amp;
              </motion.span>
              <VelvetLetters text={names[1]} play={play} delay={2.1} className="vc-foil vc-name" />
            </>
          ) : (
            <VelvetLetters text={hostsLine} play={play} delay={1.2} className="vc-foil vc-name vc-name-single" />
          )}
        </h1>

        <motion.p className="vc-headline font-editorial" {...fade(3)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="vc-scrollcue">
        <motion.div {...fade(3.8)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
