// Needs interactive mode toggle and Framer Motion transitions inside luxury titanium phone bezel
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LuxuryInviteExperience from "@/components/invite/LuxuryInviteExperience";
import { draftToExperienceData, type StudioDraftState } from "@/components/studio/studioDraftHelper";
import type { ITranslation } from "@/translations/ITranslation";

interface StudioPhonePreviewProps {
  draft: StudioDraftState;
  copy: ITranslation["Studio"];
}

export default function StudioPhonePreview({ draft, copy }: StudioPhonePreviewProps) {
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const experience = draftToExperienceData(draft);

  function activateMode(envelopeMode: boolean) {
    setShowEnvelope(envelopeMode);
    setEnvelopeKey((k) => k + 1);
  }

  return (
    <div className="sticky top-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 shadow-xs">
        <span className="truncate text-xs font-medium text-[var(--ink-muted)]">
          /i/<strong className="text-[var(--ink)]">{draft.slug || "your-event"}</strong>
        </span>
        <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/60 p-0.5">
          {([false, true] as const).map((isEnv) => {
            const active = showEnvelope === isEnv;
            return (
              <button
                key={String(isEnv)}
                type="button"
                onClick={() => activateMode(isEnv)}
                className={`relative cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  active ? "text-[var(--accent-ink)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="studio-preview-mode"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className={`absolute inset-0 rounded-full ${isEnv ? "bg-[var(--accent)]" : "bg-[var(--ink)]"}`}
                  />
                )}
                <span className="relative z-10">{isEnv ? copy.previewEnvelope : copy.previewCard}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[420px] rounded-[3rem] bg-gradient-to-b from-[#332d26] via-[#1c1915] to-[#110f0d] p-[6px] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
        <div className="relative rounded-[2.65rem] bg-[var(--surface-muted)] p-3 pt-7">
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-4 w-24 rounded-full bg-[#100e0c] ring-1 ring-white/10"
          />
          <div className="max-h-[72vh] overflow-y-auto rounded-[2rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${draft.templateSlug}-${showEnvelope}-${envelopeKey}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <LuxuryInviteExperience
                  data={experience}
                  startOpened={!showEnvelope}
                  previewMode={true}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
