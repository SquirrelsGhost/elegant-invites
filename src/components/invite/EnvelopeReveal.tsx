// Needs multi-stage Framer Motion 3D envelope hinge + rising invitation choreography
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import SparkGlyph from "@/components/home/SparkGlyph";
import WaxSealButton from "@/components/invite/WaxSealButton";
import type { EnvelopeStyle, InvitationPalette } from "@/types/invite.types";

interface EnvelopeRevealProps {
  hostsLine: string;
  monogram: string;
  dateLabel: string;
  envelopeBg: string;
  waxColor: string;
  palette: InvitationPalette;
  envelopeStyle: EnvelopeStyle;
  tapToOpenLabel: string;
  replayLabel: string;
  startOpened?: boolean;
  children: ReactNode;
}

type Stage = "sealed" | "opening" | "opened";
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function EnvelopeReveal({
  hostsLine,
  monogram,
  dateLabel,
  envelopeBg,
  waxColor,
  palette,
  envelopeStyle,
  tapToOpenLabel,
  replayLabel,
  startOpened = false,
  children,
}: EnvelopeRevealProps) {
  const [stage, setStage] = useState<Stage>(startOpened ? "opened" : "sealed");
  const reduced = useReducedMotion();
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function handleOpen() {
    if (stage !== "sealed") return;
    if (reduced) {
      setStage("opened");
      return;
    }
    setStage("opening");
    timerRef.current = window.setTimeout(() => {
      setStage("opened");
    }, 760);
  }

  function handleReplay() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStage("sealed");
  }

  const isOpening = stage === "opening";

  return (
    <div className="mx-auto w-full max-w-xl [perspective:1400px]">
      <AnimatePresence mode="wait">
        {stage !== "opened" ? (
          <motion.div
            key="envelope-closed"
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: isOpening ? 0.95 : 1, y: isOpening ? 16 : 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
            className="relative"
          >
            <button
              type="button"
              onClick={handleOpen}
              disabled={isOpening}
              aria-label={tapToOpenLabel}
              className="group relative flex min-h-[480px] w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[2.25rem] border p-8 text-center shadow-[0_36px_90px_-30px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.01]"
              style={{
                backgroundColor: envelopeBg,
                borderColor: `${palette.accent}55`,
                color: "#FAF5EB",
              }}
            >
              {/* Metallic foil liner revealed behind the flap */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-3 h-44 rounded-t-[1.75rem]"
                style={{
                  background: `linear-gradient(155deg, ${palette.accent}55 0%, ${palette.accent}18 45%, ${envelopeBg} 100%)`,
                }}
              />

              {/* Inner card peeking upward during opening */}
              <motion.div
                aria-hidden="true"
                animate={isOpening ? { y: -76, opacity: 1 } : { y: 42, opacity: 0 }}
                transition={{ duration: 0.52, delay: 0.18, ease: EDITORIAL_EASE }}
                className="pointer-events-none absolute inset-x-8 top-14 h-56 rounded-t-3xl border shadow-2xl"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: palette.accent,
                }}
              />

              {/* 3D hinged top flap */}
              <motion.div
                aria-hidden="true"
                animate={isOpening ? { rotateX: -175 } : { rotateX: 0 }}
                transition={{ duration: 0.54, delay: 0.04, ease: EDITORIAL_EASE }}
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  backgroundColor: envelopeBg,
                  borderColor: `${palette.accent}66`,
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-52 border-b shadow-lg"
              />

              {/* Pocket fold seams */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-35"
                style={{
                  background: `linear-gradient(0deg, rgba(0,0,0,0.35) 0%, transparent 100%)`,
                  clipPath: "polygon(0 100%, 50% 12%, 100% 100%)",
                }}
              />

              {envelopeStyle === "ribbon" && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-6 -translate-x-1/2 opacity-40"
                  style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}, transparent)` }}
                />
              )}

              <div className="relative z-20 mt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.38em]" style={{ color: palette.accent }}>
                  {dateLabel}
                </p>
                <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                  {hostsLine}
                </h2>
              </div>

              <div className="relative z-20 my-4 flex flex-col items-center">
                <WaxSealButton
                  monogram={monogram}
                  waxColor={waxColor}
                  accentColor={palette.accent}
                  envelopeStyle={envelopeStyle}
                  bursting={isOpening}
                />
              </div>

              <div className="relative z-20 mb-1">
                <span
                  className="inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] backdrop-blur-xs transition-colors group-hover:bg-white/5"
                  style={{ borderColor: `${palette.accent}77`, color: "#FAF5EB" }}
                >
                  <SparkGlyph className="h-2.5 w-2.5" style={{ color: palette.accent }} />
                  {tapToOpenLabel}
                </span>
              </div>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="envelope-opened"
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
          >
            {children}
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] opacity-75 transition-all hover:opacity-100"
                style={{ borderColor: `${palette.accent}55`, color: palette.ink, backgroundColor: `${palette.surface}cc` }}
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.6} />
                {replayLabel}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
