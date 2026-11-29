// Needs Framer Motion to bring the occasion line in after the name's letters
"use client";

import { motion } from "framer-motion";
import { splitKinaHosts } from "@/components/invite/kinaSuite/kinaDate";
import VelvetLetters from "@/components/invite/velvet/VelvetLetters";
import { INVITE_EASE } from "@/lib/inviteTheme";

interface KinaSuiteNamesProps {
  hostsLine: string;
  play: boolean;
  delay?: number;
  /** Class that colours the letters, e.g. a foil gradient. */
  inkClassName?: string;
}

/** The hosts as the hero headline: a pair with an ampersand, or the bride's name with the occasion beneath it. */
export default function KinaSuiteNames({ hostsLine, play, delay = 1.2, inkClassName = "vc-foil" }: KinaSuiteNamesProps) {
  const hosts = splitKinaHosts(hostsLine);
  const late = (extra: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.4, ease: INVITE_EASE, delay: delay + extra },
  });

  return (
    <h1 className="vc-names font-editorial">
      {hosts.pair ? (
        <>
          <VelvetLetters text={hosts.pair[0]} play={play} delay={delay} className={`${inkClassName} vc-name`} />
          <motion.span className="vc-amp" {...late(0.7)}>
            &amp;
          </motion.span>
          <VelvetLetters text={hosts.pair[1]} play={play} delay={delay + 0.9} className={`${inkClassName} vc-name`} />
        </>
      ) : hosts.rest ? (
        <>
          <VelvetLetters text={hosts.lead} play={play} delay={delay} className={`${inkClassName} vc-name`} />
          <motion.span className="ks-occasion" {...late(1)}>
            {hosts.rest}
          </motion.span>
        </>
      ) : (
        <VelvetLetters text={hostsLine} play={play} delay={delay} className={`${inkClassName} vc-name vc-name-single`} />
      )}
    </h1>
  );
}
