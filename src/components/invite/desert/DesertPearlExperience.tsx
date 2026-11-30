// Needs client state for the sand reveal, scroll progress and pointer-follow light
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import DesertDateScene from "@/components/invite/desert/DesertDateScene";
import DesertHero from "@/components/invite/desert/DesertHero";
import { DUSK_VARS, PEARL_VARS } from "@/components/invite/desert/desertPalette";
import DesertPrelude from "@/components/invite/desert/DesertPrelude";
import DesertScene from "@/components/invite/desert/DesertScene";
import DesertTimeline from "@/components/invite/desert/DesertTimeline";
import DesertVenueScene from "@/components/invite/desert/DesertVenueScene";
import PearlDivider from "@/components/invite/desert/PearlDivider";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import { getIntlLocale, type Locale } from "@/lib/localeCatalog";
import { getDesertPearlCopy } from "@/translations/desertPearlCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { InviteExperienceData } from "@/types/invite.types";

interface DesertPearlExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

export default function DesertPearlExperience({ data, copy, locale, previewMode, localeSwitch }: DesertPearlExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const dp = getDesertPearlCopy(locale);

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root dp-root" style={DUSK_VARS}>
      <DesertScene progress={scrollYProgress} />
      <span className="vc-spotlight" aria-hidden="true" />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <DesertPrelude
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
      <DesertHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={dp.scrollCue} play={revealed} moonRisen={preludeDone} />
      <PearlDivider />
      <DesertDateScene
        eventDateIso={data.eventDateIso}
        localeTag={getIntlLocale(locale)}
        timeLabel={data.timeLabel}
        chapter={dp.chapterDate}
        untilLabel={dp.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <PearlDivider />
      <DesertVenueScene
        chapter={dp.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <PearlDivider />
      <DesertTimeline chapter={dp.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={dp.chapterReply}
        lead={dp.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={PEARL_VARS}
      />
    </div>
  );
}
