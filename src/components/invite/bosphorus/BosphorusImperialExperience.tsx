// Needs client state for the door reveal, scroll progress and pointer-follow light
"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import BosphorusDateScene from "@/components/invite/bosphorus/BosphorusDateScene";
import BosphorusHero from "@/components/invite/bosphorus/BosphorusHero";
import BosphorusVenueScene from "@/components/invite/bosphorus/BosphorusVenueScene";
import ImperialDoorsPrelude from "@/components/invite/bosphorus/ImperialDoorsPrelude";
import StarfieldCanvas from "@/components/invite/bosphorus/StarfieldCanvas";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import VelvetTimeline from "@/components/invite/velvet/VelvetTimeline";
import type { Locale } from "@/lib/localeCatalog";
import { getBosphorusImperialCopy } from "@/translations/bosphorusImperialCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { InviteExperienceData } from "@/types/invite.types";

interface BosphorusImperialExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

const NIGHT_VARS = {
  "--inv-surface": "#071411",
  "--inv-ink": "#EEF2EA",
  "--inv-accent": "#D2AE6A",
  "--inv-on-accent": "#0B1A17",
  "--inv-env": "#071411",
  "--inv-wax": "#8C682F",
} as CSSProperties;

const PAPER_VARS = {
  "--inv-surface": "#F9F5EB",
  "--inv-ink": "#14231F",
  "--inv-accent": "#94702F",
  "--inv-on-accent": "#FFFFFF",
} as CSSProperties;

const LOCALE_TAG: Record<string, string> = { EN: "en-GB", DE: "de-DE", TR: "tr-TR" };

export default function BosphorusImperialExperience({ data, copy, locale, previewMode, localeSwitch }: BosphorusImperialExperienceProps) {
  const [revealed, setRevealed] = useState(false);
  const [preludeDone, setPreludeDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const bi = getBosphorusImperialCopy(locale);
  const reveal = useCallback(() => setRevealed(true), []);
  const finish = useCallback(() => setPreludeDone(true), []);

  useEffect(() => {
    if (preludeDone) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      html.style.overflow = previous;
    };
  }, [preludeDone]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", (e.clientX / window.innerWidth).toFixed(3));
        root.style.setProperty("--my", (e.clientY / window.innerHeight).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  function replay() {
    setRevealed(false);
    setPreludeDone(false);
  }

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root bi-root" style={NIGHT_VARS}>
      <span className="vc-spotlight" aria-hidden="true" />
      <StarfieldCanvas />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <ImperialDoorsPrelude
            key="prelude"
            monogram={data.monogram}
            eyebrow={copy.invitedEyebrow}
            dateLabel={data.dateLabel}
            openLabel={copy.tapToOpen}
            onReveal={reveal}
            onDone={finish}
          />
        )}
      </AnimatePresence>

      {localeSwitch && <div className="vc-locale">{localeSwitch}</div>}
      <BosphorusHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={bi.scrollCue} play={revealed} />
      <BosphorusDateScene
        eventDateIso={data.eventDateIso}
        localeTag={LOCALE_TAG[locale] ?? "en-GB"}
        timeLabel={data.timeLabel}
        chapter={bi.chapterDate}
        untilLabel={bi.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <BosphorusVenueScene
        chapter={bi.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <VelvetTimeline chapter={bi.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={bi.chapterReply}
        lead={bi.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={PAPER_VARS}
      />
    </div>
  );
}
