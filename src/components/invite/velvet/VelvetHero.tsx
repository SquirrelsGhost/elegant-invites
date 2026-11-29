// Needs scroll-linked motion values to let the title drift away as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface VelvetHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

export default function VelvetHero({ hostsLine, headline, eyebrow, scrollCue, play }: VelvetHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.9]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero">
      <motion.div className="vc-hero-inner" style={{ y, opacity, scale }}>
        <motion.span
          className="vc-hero-arch"
          aria-hidden="true"
          initial={{ clipPath: reduced ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)", opacity: 0 }}
          animate={play ? { clipPath: "inset(0% 0 0 0)", opacity: 1 } : {}}
          transition={{ duration: 3.2, ease: INVITE_EASE, delay: 0.4 }}
        />

        <motion.p className="vc-eyebrow" {...fade(0.9)}>
          {eyebrow}
        </motion.p>

        <h1 className="vc-names font-editorial">
          {names.length === 2 ? (
            <>
              <VelvetLetters text={names[0]} play={play} delay={1.1} className="vc-foil vc-name" />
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
            <VelvetLetters text={hostsLine} play={play} delay={1.1} className="vc-foil vc-name vc-name-single" />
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
