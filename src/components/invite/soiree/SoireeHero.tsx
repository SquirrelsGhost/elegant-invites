// Needs scroll-linked motion values so the candlelit title drifts away as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import CandleCanvas from "@/components/invite/soiree/CandleCanvas";
import SoireeCrest from "@/components/invite/soiree/SoireeCrest";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface SoireeHeroProps {
  hostsLine: string;
  monogram: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

/** First page: the house seal, the host and the invitation line, all read by the light of the burning taper. */
export default function SoireeHero({ hostsLine, monogram, headline, eyebrow, scrollCue, play }: SoireeHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const words = hostsLine.split(/\s+/).filter(Boolean);
  const lead = words.map((_, i) => words.slice(0, i).join("").length);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.5, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero sn-hero">
      {play && <CandleCanvas phase="lit" steady className="sn-candle sn-hero-candle" />}

      <motion.div className="sn-hero-inner" style={{ y, opacity }}>
        <motion.div {...fade(0.2)}>
          <SoireeCrest monogram={monogram} className="sn-hero-crest" />
        </motion.div>
        <motion.p className="vc-eyebrow" {...fade(0.7)}>
          {eyebrow}
        </motion.p>
        <h1 className="sn-names font-editorial">
          {words.map((word, i) => (
            <VelvetLetters key={`${word}-${i}`} text={word} play={play} delay={0.9 + lead[i] * 0.09} className="vc-foil sn-name" />
          ))}
        </h1>
        <motion.span className="sn-hairline" aria-hidden="true" initial={{ scaleX: 0 }} animate={play ? { scaleX: 1 } : { scaleX: 0 }} transition={{ duration: 1.8, ease: INVITE_EASE, delay: 2 }} />
        <motion.p className="vc-headline sn-headline font-editorial" {...fade(2.3)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="sn-cue">
        <motion.div {...fade(3.2)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
