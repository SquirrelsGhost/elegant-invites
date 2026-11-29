// Needs a timer and Framer Motion to retype the names and recolour the card like the Studio does
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import JourneyTypedLine from "@/components/home/journey/JourneyTypedLine";
import SuiteFaceArt from "@/components/home/themes/SuiteFaceArt";
import { getSuiteFace } from "@/components/home/themes/suiteFaces";
import TemplateOrnamentSvg from "@/components/invite/TemplateOrnamentSvg";
import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";

interface JourneyScenePersonalizeProps {
  playing: boolean;
}

const LOOKS = [TEMPLATES_CATALOG[0], TEMPLATES_CATALOG[3], TEMPLATES_CATALOG[2]];
const COLOR_FADE = { duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

export default function JourneyScenePersonalize({ playing }: JourneyScenePersonalizeProps) {
  const [turn, setTurn] = useState(0);
  const look = LOOKS[turn % LOOKS.length];
  const face = getSuiteFace(look.slug);
  const ink = face?.ink ?? look.palette.ink;
  const accent = face?.accent ?? look.palette.accent;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setTurn((t) => t + 1), 3600);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="relative flex h-[340px] w-[320px] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -4 }}
        animate={{
          opacity: 1,
          y: 0,
          rotate: -2,
          backgroundColor: look.palette.surface,
          color: ink,
          borderColor: face?.frame ?? look.palette.border,
        }}
        transition={COLOR_FADE}
        className="relative flex h-[268px] w-[194px] flex-col items-center justify-center overflow-hidden rounded-[1.4rem] border p-4 text-center shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)]"
      >
        <AnimatePresence>
          <motion.span
            key={look.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={COLOR_FADE}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
          >
            {face ? (
              <SuiteFaceArt kind={face.kind} />
            ) : (
              <span className="absolute inset-2 rounded-[1rem] border" style={{ borderColor: `${accent}77` }} />
            )}
          </motion.span>
        </AnimatePresence>
        {!face && (
          <TemplateOrnamentSvg key={look.slug} style={look.ornament} accent={accent} className="relative h-7 w-16" animated={playing} />
        )}
        <motion.span
          animate={{ color: accent }}
          transition={COLOR_FADE}
          className="relative mt-2 text-[8px] font-semibold uppercase tracking-[0.28em]"
        >
          {look.preview.monogram}
        </motion.span>
        <span className="font-editorial relative mt-2 min-h-[3.2rem] text-[1.45rem] font-semibold leading-[1.1]">
          <JourneyTypedLine key={look.slug} text={look.preview.hostsLine} playing={playing} caretColor={accent} />
        </span>
        <motion.span animate={{ backgroundColor: accent }} transition={COLOR_FADE} className="relative mt-2 h-px w-10" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="absolute right-0 top-1/2 flex -translate-y-1/2 flex-col gap-3 rounded-full border border-white/15 bg-white/[0.07] p-2 backdrop-blur-sm"
      >
        {LOOKS.map((item) => (
          <span key={item.slug} className="relative flex h-6 w-6 items-center justify-center">
            {item.slug === look.slug && (
              <motion.span
                layoutId="journey-swatch-ring"
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="absolute -inset-1 rounded-full border border-[#e6cb95]"
              />
            )}
            <span
              className="h-full w-full rounded-full border border-white/25"
              style={{
                background: `linear-gradient(135deg, ${item.palette.surface} 0 50%, ${item.palette.accent} 50% 100%)`,
              }}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
