// Needs a loop timer and Framer Motion to seal the envelope, send the link and count live replies
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, CheckCheck } from "lucide-react";
import CountUpNumber from "@/components/motion/CountUpNumber";

interface JourneySceneShareProps {
  playing: boolean;
}

const GUESTS = Array.from({ length: 14 }, (_, i) => i);
const PENDING = new Set([9, 13]);
const SPARK = "M60 31Q60 43 72 43Q60 43 60 55Q60 43 48 43Q60 43 60 31Z";

export default function JourneySceneShare({ playing }: JourneySceneShareProps) {
  const [loop, setLoop] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setLoop((n) => n + 1), 9500);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div key={loop} className="flex h-[340px] w-[320px] flex-col items-center justify-center">
      <motion.svg
        viewBox="0 0 120 86"
        fill="none"
        aria-hidden="true"
        initial={{ opacity: 0, y: -26, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 16 }}
        className="h-[78px] w-[110px] overflow-visible"
      >
        <rect x="4" y="6" width="112" height="74" rx="7" fill="#f6efe2" fillOpacity="0.06" stroke="#f1e3c6" strokeWidth="1.4" />
        <path d="M6 10L60 46L114 10" stroke="#f1e3c6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <motion.circle
          cx="60"
          cy="43"
          r="13"
          stroke="#e6cb95"
          strokeWidth="1"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: [0.6, 2.4], opacity: [0.9, 0] }}
          transition={{ duration: 0.9, delay: 0.62, ease: "easeOut" }}
          style={{ transformOrigin: "60px 43px" }}
        />
        <motion.path
          d={SPARK}
          fill="#e6cb95"
          initial={{ scale: 3, opacity: 0, rotate: -50 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.42 }}
          style={{ transformOrigin: "60px 43px" }}
        />
      </motion.svg>

      <motion.span
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.45, delay: 0.95 }}
        className="my-1.5 h-5 w-px origin-top bg-gradient-to-b from-[#e6cb95] to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 18, delay: 1.15 }}
        className="flex items-center gap-2 rounded-full border border-[#e6cb95]/35 bg-white/[0.07] py-1.5 pl-3.5 pr-2.5 text-[10px] font-medium tracking-wide text-[#f6efe2]"
      >
        <span>elegant-invites.com/i/clara-julian</span>
        <motion.span
          initial={{ color: "rgba(246,239,226,0.35)" }}
          animate={{ color: "#e6cb95" }}
          transition={{ duration: 0.4, delay: 1.9 }}
          className="flex"
        >
          <CheckCheck className="h-3.5 w-3.5" strokeWidth={2} />
        </motion.span>
      </motion.div>

      <motion.span
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.45, delay: 1.75 }}
        className="my-1.5 h-5 w-px origin-top bg-gradient-to-b from-[#e6cb95] to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-[276px] items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-sm"
      >
        <div className="shrink-0 text-center">
          <CountUpNumber value={128} duration={3} delay={2.2} className="font-editorial block text-5xl font-semibold leading-none text-[#e6cb95]" />
          <span className="mt-1.5 block text-[8px] font-semibold uppercase tracking-[0.3em] text-[#f6efe2]/70">RSVP</span>
        </div>
        <div className="grid flex-1 grid-cols-7 gap-1.5">
          {GUESTS.map((guest) => (
            <motion.span
              key={guest}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 16, delay: 2.4 + guest * 0.16 }}
              className={`flex aspect-square items-center justify-center rounded-full ${
                PENDING.has(guest) ? "border border-dashed border-[#e6cb95]/50" : "bg-[#e6cb95] text-[#1d150e]"
              }`}
            >
              {!PENDING.has(guest) && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
