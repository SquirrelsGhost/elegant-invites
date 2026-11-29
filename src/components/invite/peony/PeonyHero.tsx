// Needs scroll-linked motion values to let the bouquet and the names drift as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import PeonyBloom from "@/components/invite/peony/PeonyBloom";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface PeonyHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

export default function PeonyHero({ hostsLine, headline, eyebrow, scrollCue, play }: PeonyHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-16%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const bouquetY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-35%"]);
  const bouquetTurn = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -14]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero pa-hero">
      <motion.div className="vc-hero-inner pa-hero-inner" style={{ y, opacity }}>
        <motion.div className="pa-bouquet" style={{ y: bouquetY, rotate: bouquetTurn }}>
          <PeonyBloom className="pa-bouquet-bud pa-bouquet-bud-left" painted={play} layers={3} seed={21} leaves={[250, 310]} delay={0.9} />
          <PeonyBloom className="pa-bouquet-bud pa-bouquet-bud-right" painted={play} layers={2} seed={5} leaves={[40, 100]} delay={1.2} />
          <PeonyBloom className="pa-bouquet-main" painted={play} leaves={[62, 128, 232, 298]} delay={0.3} />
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
                transition={{ duration: 1.6, ease: INVITE_EASE, delay: 1.9 }}
              >
                &amp;
              </motion.span>
              <VelvetLetters text={names[1]} play={play} delay={2.1} className="vc-foil vc-name" />
            </>
          ) : (
            <VelvetLetters text={hostsLine} play={play} delay={1.1} className="vc-foil vc-name vc-name-single" />
          )}
        </h1>

        <svg viewBox="0 0 300 24" className="pa-brushline" aria-hidden="true">
          <motion.path
            d="M8 14C58 5 112 21 168 12S256 6 292 13"
            filter="url(#pa-dry-brush)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={play ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 1.5, ease: INVITE_EASE, delay: reduced ? 0 : 3 }}
          />
        </svg>

        <motion.p className="vc-headline font-editorial" {...fade(3.3)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="vc-scrollcue">
        <motion.div {...fade(4)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
