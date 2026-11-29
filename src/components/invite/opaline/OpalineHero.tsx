// Needs scroll-linked motion values for the floating rings and the glass card
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface OpalineHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  /** True once the frost has started to clear. The names stand from the start so they shimmer through the frosted pane. */
  play: boolean;
}

export default function OpalineHero({ hostsLine, headline, eyebrow, scrollCue, play }: OpalineHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const nearY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-120%"]);
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-55%"]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 1.2, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero oa-hero">
      <motion.div className="vc-hero-inner oa-hero-inner" style={{ y, opacity }}>
        <motion.div
          className="oa-card-rise"
          initial={{ scale: 0.9, y: 30 }}
          animate={play ? { scale: 1, y: 0 } : { scale: 0.9, y: 30 }}
          transition={{ duration: reduced ? 0 : 2, ease: INVITE_EASE, delay: reduced ? 0 : 0.2 }}
        >
          <div className="oa-card-float">
            <div className="oa-card">
              <span className="oa-card-sheen" data-play={play} aria-hidden="true" />
              <motion.p className="oa-pill" {...fade(0.9)}>
                {eyebrow}
              </motion.p>

              <h1 className="vc-names font-editorial">
                {names.length === 2 ? (
                  <>
                    <VelvetLetters text={names[0]} play delay={0.2} className="vc-foil vc-name" />
                    <span className="vc-amp oa-amp">&amp;</span>
                    <VelvetLetters text={names[1]} play delay={0.7} className="vc-foil vc-name" />
                  </>
                ) : (
                  <VelvetLetters text={hostsLine} play delay={0.2} className="vc-foil vc-name vc-name-single" />
                )}
              </h1>

              <motion.p className="vc-headline" {...fade(1.4)}>
                {headline}
              </motion.p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.span className="oa-ring-drift oa-ring-drift-a" style={{ y: farY }} aria-hidden="true">
        <span className="oa-ring" />
      </motion.span>
      <motion.span className="oa-ring-drift oa-ring-drift-b" style={{ y: nearY }} aria-hidden="true">
        <span className="oa-ring oa-ring-thin" />
      </motion.span>

      <div className="vc-scrollcue">
        <motion.div {...fade(2.4)}>
          <span>{scrollCue}</span>
          <i />
        </motion.div>
      </div>
    </section>
  );
}
