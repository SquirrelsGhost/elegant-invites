// Needs scroll-linked motion values to let the moon and the names drift as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface DesertHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
  /** True once the pearl from the prelude has landed, so the moon can take its place. */
  moonRisen: boolean;
}

export default function DesertHero({ hostsLine, headline, eyebrow, scrollCue, play, moonRisen }: DesertHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const moonY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-60%"]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero dp-hero">
      <motion.div className="vc-hero-inner dp-hero-inner" style={{ y, opacity }}>
        <motion.div className="dp-moon-drift" style={{ y: moonY }}>
          <div className="dp-moon" data-dp-moon data-risen={moonRisen}>
            <span className="dp-moon-halo" aria-hidden="true" />
            <span className="dp-pearl" aria-hidden="true" />
          </div>
        </motion.div>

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
