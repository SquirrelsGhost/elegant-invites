// Needs client state for the lamp-lit opening, page progress and pointer-follow light
"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import PerdeDateScene from "@/components/invite/perde/PerdeDateScene";
import PerdeFrame from "@/components/invite/perde/PerdeFrame";
import PerdeHero from "@/components/invite/perde/PerdeHero";
import { CURTAIN_VARS, SCREEN_VARS } from "@/components/invite/perde/perdePalette";
import PerdePrelude from "@/components/invite/perde/PerdePrelude";
import PerdeProcession from "@/components/invite/perde/PerdeProcession";
import PerdeTimeline from "@/components/invite/perde/PerdeTimeline";
import PerdeVenueScene from "@/components/invite/perde/PerdeVenueScene";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { getHayalPerdesiCopy } from "@/translations/hayalPerdesiCopy";
import type { InviteExperienceData } from "@/types/invite.types";

interface HayalPerdesiExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

const LOCALE_TAG: Record<string, string> = { EN: "en-GB", DE: "de-DE", TR: "tr-TR" };

export default function HayalPerdesiExperience({ data, copy, locale, previewMode, localeSwitch }: HayalPerdesiExperienceProps) {
  const [revealed, setRevealed] = useState(false);
  const [preludeDone, setPreludeDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const hp = getHayalPerdesiCopy(locale);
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
    <div ref={rootRef} className="inv-root vc-root hp-root" style={SCREEN_VARS}>
      <PerdeFrame />
      <span className="vc-spotlight" aria-hidden="true" />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <PerdePrelude key="prelude" monogram={data.monogram} eyebrow={copy.invitedEyebrow} dateLabel={data.dateLabel} openLabel={copy.tapToOpen} onReveal={reveal} onDone={finish} />
        )}
      </AnimatePresence>

      {localeSwitch && <div className="vc-locale">{localeSwitch}</div>}
      <PerdeHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={hp.scrollCue} play={revealed} />
      <PerdeProcession />
      <PerdeDateScene
        eventDateIso={data.eventDateIso}
        localeTag={LOCALE_TAG[locale] ?? "en-GB"}
        timeLabel={data.timeLabel}
        chapter={hp.chapterDate}
        untilLabel={hp.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <PerdeVenueScene
        chapter={hp.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <PerdeProcession />
      <PerdeTimeline chapter={hp.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={hp.chapterReply}
        lead={hp.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={CURTAIN_VARS}
      />
    </div>
  );
}
