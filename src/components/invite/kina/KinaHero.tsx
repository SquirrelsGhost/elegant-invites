// Needs scroll-linked motion values to let the title and medallion drift as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import HennaMandala from "@/components/invite/kina/HennaMandala";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface KinaHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

/** "Aylin'in Kına Gecesi" → the name set large, the occasion as a quiet second line. */
function splitHosts(hostsLine: string): { lead: string; rest: string } {
  const [lead, ...rest] = hostsLine.trim().split(/\s+/);
  return rest.length > 0 && lead.length <= 10 ? { lead, rest: rest.join(" ") } : { lead: hostsLine, rest: "" };
}

export default function KinaHero({ hostsLine, headline, eyebrow, scrollCue, play }: KinaHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const turn = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 45]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const solo = splitHosts(hostsLine);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero">
      <motion.div className="vc-hero-inner sk-hero-inner" style={{ y, opacity }}>
        <motion.div className="sk-medallion" aria-hidden="true" style={{ rotate: turn }}>
          <HennaMandala className="sk-medallion-spin" play={play} delay={0.5} />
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
          ) : solo.rest ? (
            <>
              <VelvetLetters text={solo.lead} play={play} delay={1.2} className="vc-foil vc-name" />
              <motion.span className="sk-occasion" {...fade(2.2)}>
                {solo.rest}
              </motion.span>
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
