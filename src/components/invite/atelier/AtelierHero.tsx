// Needs scroll-linked motion values so the two name lines slide apart as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface AtelierHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  meta: string;
  scrollCue: string;
  play: boolean;
}

export default function AtelierHero({ hostsLine, headline, eyebrow, meta, scrollCue, play }: AtelierHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const firstX = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-14%"]);
  const secondX = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "14%"]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const lines = names.length === 2 ? names : [hostsLine];
  const longest = Math.max(lines[0].length, lines[1]?.length ?? 0, 3);
  const rise = (delay: number) => ({
    initial: { y: "108%" },
    animate: play ? { y: "0%" } : { y: "108%" },
    transition: { duration: 1.3, ease: INVITE_EASE, delay },
  });
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 1.1, ease: INVITE_EASE, delay },
  });
  const rule = (delay: number) => ({
    initial: { scaleX: 0 },
    animate: play ? { scaleX: 1 } : { scaleX: 0 },
    transition: { duration: 1.6, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="am-hero">
      <motion.div className="am-hero-top" {...fade(0.2)}>
        <span>{eyebrow}</span>
        <span>{meta}</span>
      </motion.div>

      <h1 className="am-names" aria-label={hostsLine} style={{ fontSize: `min(19rem, 27svh, ${(88 / (longest * 0.76)).toFixed(2)}vw)` }}>
        <span className="am-mask" aria-hidden="true">
          <motion.span className="am-line" style={{ x: firstX }} {...rise(0.35)}>
            {lines[0]}
          </motion.span>
        </span>
        {lines[1] && (
          <span className="am-between" aria-hidden="true">
            <motion.i className="am-rule" {...rule(0.7)} />
            <motion.em className="am-amp font-editorial" {...fade(1.1)}>
              &amp;
            </motion.em>
            <motion.i className="am-rule am-rule-short" {...rule(0.9)} />
          </span>
        )}
        {lines[1] && (
          <span className="am-mask" aria-hidden="true">
            <motion.span className="am-line am-line-end" style={{ x: secondX }} {...rise(0.55)}>
              {lines[1]}
            </motion.span>
          </span>
        )}
      </h1>

      <div className="am-hero-foot">
        <motion.i className="am-rule" aria-hidden="true" {...rule(1)} />
        <motion.p className="am-hero-headline" {...fade(1.3)}>
          {headline}
        </motion.p>
        <motion.p className="am-hero-cue" {...fade(1.7)}>
          {scrollCue} <span aria-hidden="true">↓</span>
        </motion.p>
      </div>
    </section>
  );
}
