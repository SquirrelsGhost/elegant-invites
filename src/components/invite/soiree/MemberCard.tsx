// Needs scroll progress to tilt the card in space and sweep candlelight across its metal
"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SoireeCrest from "@/components/invite/soiree/SoireeCrest";

interface MemberCardProps {
  host: string;
  monogram: string;
  serial: string;
  dateLine: string;
  admit: string;
}

const ROSETTE = Array.from({ length: 36 }, (_, i) => i * 5);

/** The personal admission: a black metal card that turns in the light as the guest scrolls past. */
export default function MemberCard({ host, monogram, serial, dateLine, admit }: MemberCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [0, 0, 0] : [-30, 0, 24]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [0, 0, 0] : [16, 2, -10]);
  const sheen = useTransform(scrollYProgress, [0.15, 0.85], ["-160%", "380%"]);

  return (
    <div ref={ref} className="sn-card-stage">
      <motion.div className="sn-card" style={{ rotateX, rotateY }}>
        <svg className="sn-card-rosette" viewBox="0 0 200 200" aria-hidden="true">
          {ROSETTE.map((deg) => (
            <ellipse key={deg} cx="100" cy="100" rx="97" ry="30" transform={`rotate(${deg} 100 100)`} fill="none" stroke="currentColor" strokeWidth="0.35" />
          ))}
        </svg>
        <span className="sn-card-host">{host}</span>
        <span className="sn-card-serial">N° {serial}</span>
        <SoireeCrest monogram={monogram} className="sn-card-crest" />
        <span className="sn-card-date">{dateLine}</span>
        <span className="sn-card-admit">{admit}</span>
        <motion.span className="sn-card-sheen" aria-hidden="true" style={{ x: reduced ? "120%" : sheen, skewX: -14 }} />
      </motion.div>
      <span className="sn-card-shadow" aria-hidden="true" />
    </div>
  );
}
