// Needs scroll-linked motion values to let the arch drift as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import PampasStem from "@/components/invite/henna/PampasStem";
import KinaSuiteNames from "@/components/invite/kinaSuite/KinaSuiteNames";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface HennaHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

const RAYS = Array.from({ length: 16 }, (_, i) => i * 22.5);

/** On the stained page: a boho arch draws itself around the bride's name, a small sun turns above it and pampas sways at its feet. */
export default function HennaHero({ hostsLine, headline, eyebrow, scrollCue, play }: HennaHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-16%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero th-hero">
      <motion.div className="th-arch-wrap" data-play={play} style={{ y, opacity }}>
        <svg className="th-arch" viewBox="-150 -220 300 440" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-146 220V-74A146 146 0 0 1 146 -74V220" pathLength={1} />
          <path className="th-arch-inner" d="M-134 220V-74A134 134 0 0 1 134 -74V220" pathLength={1} />
        </svg>
        <PampasStem className="th-pampas-l1" seed={0} />
        <PampasStem className="th-pampas-l2" seed={1} />
        <PampasStem className="th-pampas-r1" seed={0.4} />
        <PampasStem className="th-pampas-r2" seed={1.3} />

        <motion.svg className="th-sun" viewBox="-40 -40 80 80" aria-hidden="true" {...fade(1.9)}>
          <circle r="15" />
          <g className="th-sun-rays">
            {RAYS.map((turn, i) => (
              <path key={turn} d={i % 2 === 0 ? "M0 -22V-34" : "M0 -22V-28"} transform={`rotate(${turn})`} />
            ))}
          </g>
        </motion.svg>
        <motion.p className="vc-eyebrow" {...fade(2.1)}>
          {eyebrow}
        </motion.p>
        <KinaSuiteNames hostsLine={hostsLine} play={play} delay={2.2} inkClassName="th-ink" />
        <motion.p className="vc-headline font-editorial" {...fade(3.6)}>
          {headline}
        </motion.p>
      </motion.div>

      <div className="vc-scrollcue">
        <motion.div {...fade(4.2)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
