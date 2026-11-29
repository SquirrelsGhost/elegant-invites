// Needs scroll-linked motion values so branches, sun and names drift apart as guests scroll
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import AmalfiVista from "@/components/invite/amalfi/AmalfiVista";
import LemonBranch from "@/components/invite/amalfi/LemonBranch";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface AmalfiHeroProps {
  hostsLine: string;
  headline: string;
  eyebrow: string;
  scrollCue: string;
  play: boolean;
}

export default function AmalfiHero({ hostsLine, headline, eyebrow, scrollCue, play }: AmalfiHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const branchY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-35%"]);
  const sunY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "70%"]);
  const names = hostsLine.split(/\s+&\s+/).filter(Boolean);
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay },
  });
  const drop = (delay: number) => ({
    initial: { opacity: 0, y: "-30%" },
    animate: play ? { opacity: 1, y: "0%" } : { opacity: 0, y: "-30%" },
    transition: { duration: 2.4, ease: INVITE_EASE, delay },
  });

  return (
    <section ref={ref} className="vc-hero ab-hero">
      <motion.span className="ab-sun" aria-hidden="true" style={{ y: sunY }} />
      <AmalfiVista progress={scrollYProgress} still={Boolean(reduced)} />

      <motion.div className="ab-branch ab-branch-left" style={{ y: branchY }}>
        <motion.div {...drop(0.3)}>
          <LemonBranch className="ab-branch-art" />
        </motion.div>
      </motion.div>
      <motion.div className="ab-branch ab-branch-right" style={{ y: branchY }}>
        <motion.div {...drop(0.6)}>
          <LemonBranch className="ab-branch-art" />
        </motion.div>
      </motion.div>

      <motion.div className="vc-hero-inner" style={{ y, opacity }}>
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
