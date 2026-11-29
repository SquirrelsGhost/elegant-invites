// Needs pointer motion values for 3D perspective tilt, the seal stamp and dynamic foil sheen on the Hero suite card
"use client";

import type { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import HeroDeckCardContent from "@/components/home/HeroDeckCardContent";
import SuiteFaceArt from "@/components/home/themes/SuiteFaceArt";
import { getSuiteFace } from "@/components/home/themes/suiteFaces";
import type { Locale } from "@/lib/seoLocales";
import type { InvitationTemplate } from "@/types/invite.types";

interface HeroDeckCardProps {
  suite: InvitationTemplate;
  locale: Locale;
  active?: boolean;
  previewCta: string;
  customizeCta: string;
}

const TILT_SPRING = { stiffness: 260, damping: 24 };

export default function HeroDeckCard({ suite, locale, active = true, previewCta, customizeCta }: HeroDeckCardProps) {
  const face = getSuiteFace(suite.slug);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const rotateX = useSpring(rawRx, TILT_SPRING);
  const rotateY = useSpring(rawRy, TILT_SPRING);

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 9);
    rawRy.set((px - 0.5) * 11);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  }

  function handlePointerLeave() {
    rawRx.set(0);
    rawRy.set(0);
    sheenX.set(50);
    sheenY.set(30);
  }

  const foilGlow = useMotionTemplate`radial-gradient(280px circle at ${sheenX}% ${sheenY}%, rgba(255, 248, 232, 0.22), transparent 72%)`;

  return (
    <motion.div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative h-full rounded-[2.25rem] p-1.5 shadow-[0_32px_80px_-28px_rgba(20,16,12,0.4)]"
    >
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-[calc(2.25rem-0.375rem)] border p-4 sm:p-5"
        style={{
          backgroundColor: suite.palette.surface,
          color: suite.palette.ink,
          borderColor: face?.frame ?? suite.palette.border,
        }}
      >
        {face && <SuiteFaceArt kind={face.kind} />}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: foilGlow }}
        />
        {active && <span aria-hidden="true" className="hx-sheen-once pointer-events-none absolute inset-0" />}

        <div
          className="relative flex flex-1 flex-col justify-center rounded-[1.55rem] border px-5 py-7 text-center sm:px-6"
          style={{ borderColor: face ? "transparent" : `${suite.palette.accent}66` }}
        >
          <HeroDeckCardContent
            suite={suite}
            locale={locale}
            active={active}
            face={face}
            previewCta={previewCta}
            customizeCta={customizeCta}
          />
        </div>
      </div>
    </motion.div>
  );
}
