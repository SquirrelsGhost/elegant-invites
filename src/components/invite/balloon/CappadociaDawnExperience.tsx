// Needs client state for the lift-off, page progress and pointer-follow light
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import BalloonDateScene from "@/components/invite/balloon/BalloonDateScene";
import BalloonHero from "@/components/invite/balloon/BalloonHero";
import { CLOUD_VARS, DAWN_VARS } from "@/components/invite/balloon/balloonPalette";
import BalloonPrelude from "@/components/invite/balloon/BalloonPrelude";
import BalloonSky from "@/components/invite/balloon/BalloonSky";
import BalloonTimeline from "@/components/invite/balloon/BalloonTimeline";
import BalloonVenueScene from "@/components/invite/balloon/BalloonVenueScene";
import BuntingDivider from "@/components/invite/balloon/BuntingDivider";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import { getIntlLocale, type Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { getCappadociaDawnCopy } from "@/translations/cappadociaDawnCopy";
import type { InviteExperienceData } from "@/types/invite.types";

interface CappadociaDawnExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

export default function CappadociaDawnExperience({ data, copy, locale, previewMode, localeSwitch }: CappadociaDawnExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const kb = getCappadociaDawnCopy(locale);

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root kb-root" style={DAWN_VARS}>
      <BalloonSky progress={scrollYProgress} />
      <span className="vc-spotlight" aria-hidden="true" />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <BalloonPrelude key="prelude" monogram={data.monogram} eyebrow={copy.invitedEyebrow} dateLabel={data.dateLabel} openLabel={copy.tapToOpen} onReveal={reveal} onDone={finish} />
        )}
      </AnimatePresence>

      {localeSwitch && <div className="vc-locale">{localeSwitch}</div>}
      <BalloonHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} monogram={data.monogram} scrollCue={kb.scrollCue} play={revealed} landed={preludeDone} />
      <BuntingDivider />
      <BalloonDateScene
        eventDateIso={data.eventDateIso}
        localeTag={getIntlLocale(locale)}
        timeLabel={data.timeLabel}
        chapter={kb.chapterDate}
        untilLabel={kb.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <BuntingDivider />
      <BalloonVenueScene
        chapter={kb.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <BuntingDivider />
      <BalloonTimeline chapter={kb.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={kb.chapterReply}
        lead={kb.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={CLOUD_VARS}
      />
    </div>
  );
}
