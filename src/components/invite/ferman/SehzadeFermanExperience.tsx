// Needs client state for the scroll reveal, page progress and pointer-follow light
"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import FermanCorners from "@/components/invite/ferman/FermanCorners";
import FermanDateScene from "@/components/invite/ferman/FermanDateScene";
import FermanDivider from "@/components/invite/ferman/FermanDivider";
import FermanHero from "@/components/invite/ferman/FermanHero";
import { LAPIS_VARS, PARCHMENT_VARS } from "@/components/invite/ferman/fermanPalette";
import FermanPrelude from "@/components/invite/ferman/FermanPrelude";
import FermanTimeline from "@/components/invite/ferman/FermanTimeline";
import FermanVenueScene from "@/components/invite/ferman/FermanVenueScene";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { getSehzadeFermanCopy } from "@/translations/sehzadeFermanCopy";
import type { InviteExperienceData } from "@/types/invite.types";

interface SehzadeFermanExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

const LOCALE_TAG: Record<string, string> = { EN: "en-GB", DE: "de-DE", TR: "tr-TR" };

export default function SehzadeFermanExperience({ data, copy, locale, previewMode, localeSwitch }: SehzadeFermanExperienceProps) {
  const [revealed, setRevealed] = useState(false);
  const [preludeDone, setPreludeDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const sf = getSehzadeFermanCopy(locale);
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
    <div ref={rootRef} className="inv-root vc-root sf-root" style={PARCHMENT_VARS}>
      <span className="vc-spotlight" aria-hidden="true" />
      <span className="vc-grain" aria-hidden="true" />
      <FermanCorners />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <FermanPrelude key="prelude" monogram={data.monogram} eyebrow={copy.invitedEyebrow} dateLabel={data.dateLabel} openLabel={copy.tapToOpen} onReveal={reveal} onDone={finish} />
        )}
      </AnimatePresence>

      {localeSwitch && <div className="vc-locale">{localeSwitch}</div>}
      <FermanHero hostsLine={data.hostsLine} headline={data.headline} decree={sf.decree} scrollCue={sf.scrollCue} play={revealed} />
      <FermanDivider />
      <FermanDateScene
        eventDateIso={data.eventDateIso}
        localeTag={LOCALE_TAG[locale] ?? "en-GB"}
        timeLabel={data.timeLabel}
        chapter={sf.chapterDate}
        untilLabel={sf.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <FermanDivider />
      <FermanVenueScene
        chapter={sf.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <FermanDivider />
      <FermanTimeline chapter={sf.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={sf.chapterReply}
        lead={sf.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={LAPIS_VARS}
      />
    </div>
  );
}
