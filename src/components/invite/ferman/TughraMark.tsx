// Needs Framer Motion to write the emblem stroke by stroke in gold ink
"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TughraMarkProps {
  play: boolean;
  delay?: number;
}

interface InkStroke {
  d: string;
  width: number;
  at: number;
}

/** Order follows the calligrapher's hand: base, the two great loops, the three shafts with their pennants, then the arms. */
const GOLD_STROKES: readonly InkStroke[] = [
  { d: "M118 186 C142 170 176 196 214 176", width: 4.4, at: 0 },
  { d: "M130 199 C156 188 184 206 222 190", width: 3.2, at: 0.15 },
  { d: "M148 210 C168 203 188 212 208 204", width: 2.4, at: 0.3 },
  { d: "M226 172 C170 204 44 200 26 146 C12 100 76 66 142 92 C184 109 200 144 184 170", width: 3.8, at: 0.4 },
  { d: "M206 166 C160 186 72 182 58 146 C48 114 96 94 140 112 C166 123 176 146 166 162", width: 2.4, at: 0.75 },
  { d: "M152 184 C149 136 151 84 155 30", width: 3.8, at: 1.1 },
  { d: "M176 184 C174 130 175 74 178 18", width: 3.8, at: 1.25 },
  { d: "M200 184 C199 136 200 84 202 30", width: 3.8, at: 1.4 },
  { d: "M155 30 C138 48 160 70 143 98", width: 2.2, at: 1.7 },
  { d: "M178 18 C160 40 184 62 166 92", width: 2.2, at: 1.8 },
  { d: "M202 30 C186 50 208 72 191 100", width: 2.2, at: 1.9 },
  { d: "M112 160 C170 140 240 134 300 142", width: 3.4, at: 2 },
  { d: "M118 174 C178 156 240 150 300 142", width: 2.4, at: 2.15 },
];

const LAPIS_VINES: readonly string[] = [
  "M84 148 C92 128 122 126 130 142 C137 156 123 168 112 163 C103 159 105 148 113 148",
  "M222 150 C236 140 252 140 262 148",
  "M236 158 C248 152 262 152 272 157",
];

const FLOWERS: readonly [number, number, number][] = [
  [113, 148, 3.4],
  [70, 150, 2.4],
  [262, 148, 2.6],
  [272, 157, 2],
  [155, 30, 2.6],
  [178, 18, 2.6],
  [202, 30, 2.6],
];

/** A tuğra-inspired emblem: not a real sultan's cipher, but drawn in the same hand. */
export default function TughraMark({ play, delay = 0 }: TughraMarkProps) {
  const reduced = useReducedMotion();
  const gold = useId();
  const speed = 0.62;
  const end = delay + 2.15 * speed + 1;

  return (
    <svg className="sf-tughra" viewBox="0 0 320 226" aria-hidden="true">
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8E6A1F" />
          <stop offset="0.35" stopColor="#D9B45E" />
          <stop offset="0.55" stopColor="#F5E2A6" />
          <stop offset="0.8" stopColor="#B88B32" />
          <stop offset="1" stopColor="#8E6A1F" />
        </linearGradient>
      </defs>
      {GOLD_STROKES.map((stroke) => (
        <motion.path
          key={stroke.d}
          d={stroke.d}
          fill="none"
          stroke={`url(#${gold})`}
          strokeWidth={stroke.width}
          strokeLinecap="round"
          initial={{ pathLength: reduced ? 1 : 0, opacity: 0 }}
          animate={play ? { pathLength: 1, opacity: 1 } : { pathLength: reduced ? 1 : 0, opacity: 0 }}
          transition={{ pathLength: { duration: 1.1, ease: [0.5, 0, 0.2, 1], delay: delay + stroke.at * speed }, opacity: { duration: 0.2, delay: delay + stroke.at * speed } }}
        />
      ))}
      {LAPIS_VINES.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          className="sf-tughra-vine"
          initial={{ pathLength: reduced ? 1 : 0, opacity: 0 }}
          animate={play ? { pathLength: 1, opacity: 1 } : { pathLength: reduced ? 1 : 0, opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: end - 0.6 + i * 0.2 }}
        />
      ))}
      {FLOWERS.map(([cx, cy, r], i) => (
        <motion.circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          className={i < 4 ? "sf-tughra-bud" : "sf-tughra-tip"}
          initial={{ scale: 0, opacity: 0 }}
          animate={play ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: end + i * 0.08 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
    </svg>
  );
}
