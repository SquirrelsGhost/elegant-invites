// Needs scroll-linked motion values to turn the wreath and let the title drift as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import RoseWreath from "@/components/invite/gul/RoseWreath";
import KinaSuiteNames from "@/components/invite/kinaSuite/KinaSuiteNames";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface RoseHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

/** In the heart of the rose: the bride's name inside a wreath that grows from a posy of roses. */
export default function RoseHero({ hostsLine, headline, eyebrow, scrollCue, play }: RoseHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const turn = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 28]);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero">
      <motion.div className="vc-hero-inner gb-hero-inner" style={{ y, opacity }}>
        <div className="gb-wreath-wrap" data-play={play}>
          <motion.div className="gb-wreath-turn" style={{ rotate: turn }}>
            <RoseWreath />
          </motion.div>
          <motion.p className="vc-eyebrow" {...fade(0.9)}>
            {eyebrow}
          </motion.p>
          <KinaSuiteNames hostsLine={hostsLine} play={play} delay={1.1} />
        </div>
        <motion.p className="vc-headline font-editorial" {...fade(2.8)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="vc-scrollcue">
        <motion.div {...fade(3.6)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
