// Needs client state for the veil reveal, scroll progress and pointer-follow candlelight
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import KinaDateScene from "@/components/invite/kina/KinaDateScene";
import KinaEmberCanvas from "@/components/invite/kina/KinaEmberCanvas";
import KinaHero from "@/components/invite/kina/KinaHero";
import { HENNA_PAPER_VARS, RUBY_VARS } from "@/components/invite/kina/kinaPalette";
import KinaPrelude from "@/components/invite/kina/KinaPrelude";
import KinaTulipDivider from "@/components/invite/kina/KinaTulipDivider";
import KinaVenueScene from "@/components/invite/kina/KinaVenueScene";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import VelvetTimeline from "@/components/invite/velvet/VelvetTimeline";
import { getIntlLocale, type Locale } from "@/lib/localeCatalog";
import { getSultanahmetKinaCopy } from "@/translations/sultanahmetKinaCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { InviteExperienceData } from "@/types/invite.types";

interface SultanahmetKinaExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

export default function SultanahmetKinaExperience({ data, copy, locale, previewMode, localeSwitch }: SultanahmetKinaExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const sk = getSultanahmetKinaCopy(locale);

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root sk-root" style={RUBY_VARS}>
      <span className="sk-brocade" aria-hidden="true" />
      <span className="vc-spotlight" aria-hidden="true" />
      <KinaEmberCanvas />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <KinaPrelude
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
      <KinaHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={sk.scrollCue} play={revealed} />
      <KinaTulipDivider />
      <KinaDateScene
        eventDateIso={data.eventDateIso}
        localeTag={getIntlLocale(locale)}
        timeLabel={data.timeLabel}
        chapter={sk.chapterDate}
        untilLabel={sk.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <KinaTulipDivider />
      <KinaVenueScene
        chapter={sk.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <KinaTulipDivider />
      <VelvetTimeline chapter={sk.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={sk.chapterReply}
        lead={sk.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={HENNA_PAPER_VARS}
      />
    </div>
  );
}
