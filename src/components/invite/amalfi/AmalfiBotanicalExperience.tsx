// Needs client state for the tile reveal, scroll progress and pointer-follow light
"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import AmalfiDateScene from "@/components/invite/amalfi/AmalfiDateScene";
import AmalfiHero from "@/components/invite/amalfi/AmalfiHero";
import { DAY_VARS, DUSK_VARS, PAPER_VARS } from "@/components/invite/amalfi/amalfiPalette";
import AmalfiVenueScene from "@/components/invite/amalfi/AmalfiVenueScene";
import MajolicaPrelude from "@/components/invite/amalfi/MajolicaPrelude";
import PollenCanvas from "@/components/invite/amalfi/PollenCanvas";
import StringLights from "@/components/invite/amalfi/StringLights";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import VelvetTimeline from "@/components/invite/velvet/VelvetTimeline";
import type { Locale } from "@/lib/localeCatalog";
import { getAmalfiBotanicalCopy } from "@/translations/amalfiBotanicalCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { InviteExperienceData } from "@/types/invite.types";

interface AmalfiBotanicalExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

const LOCALE_TAG: Record<string, string> = { EN: "en-GB", DE: "de-DE", TR: "tr-TR" };

export default function AmalfiBotanicalExperience({ data, copy, locale, previewMode, localeSwitch }: AmalfiBotanicalExperienceProps) {
  const [revealed, setRevealed] = useState(false);
  const [preludeDone, setPreludeDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const ab = getAmalfiBotanicalCopy(locale);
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
    <div ref={rootRef} className="inv-root vc-root ab-root" style={DAY_VARS}>
      <span className="vc-spotlight" aria-hidden="true" />
      <PollenCanvas />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <MajolicaPrelude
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
      <AmalfiHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={ab.scrollCue} play={revealed} />
      <AmalfiDateScene
        eventDateIso={data.eventDateIso}
        localeTag={LOCALE_TAG[locale] ?? "en-GB"}
        timeLabel={data.timeLabel}
        chapter={ab.chapterDate}
        untilLabel={ab.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <AmalfiVenueScene
        chapter={ab.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <div className="inv-root ab-dusk" style={DUSK_VARS}>
        <StringLights />
        <VelvetTimeline chapter={ab.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
        <VelvetRsvpFinale
          chapter={ab.chapterReply}
          lead={ab.replyLead}
          form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
          craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
          replayLabel={copy.replayEnvelope}
          onReplay={replay}
          paperVars={PAPER_VARS}
        />
      </div>
    </div>
  );
}
