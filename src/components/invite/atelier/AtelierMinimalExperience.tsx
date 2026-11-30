// Needs client state for the gallery walk-in, scroll progress and the pointer crosshair
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import AtelierDateScene from "@/components/invite/atelier/AtelierDateScene";
import AtelierHero from "@/components/invite/atelier/AtelierHero";
import { INK_VARS, WHITE_VARS } from "@/components/invite/atelier/atelierPalette";
import AtelierProgramme from "@/components/invite/atelier/AtelierProgramme";
import AtelierVenueScene from "@/components/invite/atelier/AtelierVenueScene";
import GalleryPrelude from "@/components/invite/atelier/GalleryPrelude";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import { getIntlLocale, type Locale } from "@/lib/localeCatalog";
import { getAtelierMinimalCopy } from "@/translations/atelierMinimalCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { InviteExperienceData } from "@/types/invite.types";

interface AtelierMinimalExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

export default function AtelierMinimalExperience({ data, copy, locale, previewMode, localeSwitch }: AtelierMinimalExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const am = getAtelierMinimalCopy(locale);
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(data.eventDateIso);
  const meta = dateMatch ? `${dateMatch[3]}.${dateMatch[2]}.${dateMatch[1]}` : data.dateLabel;

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root am-root" style={WHITE_VARS}>
      <span className="am-grid" aria-hidden="true" />
      <span className="am-cross" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <GalleryPrelude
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
      <AtelierHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} meta={meta} scrollCue={am.scrollCue} play={revealed} />
      <AtelierDateScene
        eventDateIso={data.eventDateIso}
        localeTag={getIntlLocale(locale)}
        timeLabel={data.timeLabel}
        chapter={am.chapterDate}
        untilLabel={am.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <AtelierVenueScene
        chapter={am.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <AtelierProgramme chapter={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={am.chapterReply}
        lead={am.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={INK_VARS}
      />
    </div>
  );
}
