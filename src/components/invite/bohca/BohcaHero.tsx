// Needs scroll-linked motion values to let the embroidered panel drift as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import EmbroideryMotif from "@/components/invite/bohca/EmbroideryMotif";
import KinaSuiteNames from "@/components/invite/kinaSuite/KinaSuiteNames";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface BohcaHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

const CORNERS = ["tl", "tr", "br", "bl"] as const;

/** Inside the opened bohça: a gold border stitches itself around the bride's name. */
export default function BohcaHero({ hostsLine, headline, eyebrow, scrollCue, play }: BohcaHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero">
      <motion.div className="vc-hero-inner zb-hero-inner" data-play={play} style={{ y, opacity }}>
        <span className="zb-frame" aria-hidden="true" />
        {CORNERS.map((corner) => (
          <svg key={corner} className={`zb-corner zb-corner-${corner}`} viewBox="0 0 60 60" aria-hidden="true">
            <path d="M4 4C22 6 36 14 40 30C30 28 14 20 4 4ZM4 4C6 22 14 36 30 40C28 30 20 14 4 4Z" />
            <path className="zb-thread" d="M4 4L34 34M40 30C48 30 54 24 52 17C50 12 44 13 45 18M30 40C30 48 24 54 17 52C12 50 13 44 18 45" />
            <circle cx="42" cy="42" r="2.4" />
          </svg>
        ))}

        <motion.div className="zb-hero-motif" initial={{ opacity: 0, scale: 0.7, y: 14 }} animate={play ? { opacity: 1, scale: 1, y: 0 } : {}} transition={{ duration: 1.8, ease: INVITE_EASE, delay: 0.9 }}>
          <EmbroideryMotif />
        </motion.div>

        <motion.p className="vc-eyebrow" {...fade(1.3)}>
          {eyebrow}
        </motion.p>
        <KinaSuiteNames hostsLine={hostsLine} play={play} delay={1.5} />
        <motion.p className="vc-headline font-editorial" {...fade(3.2)}>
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
