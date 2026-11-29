// Needs client state for the watercolour reveal, scroll progress and pointer-follow light
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import AquarellePrelude from "@/components/invite/peony/AquarellePrelude";
import PeonyDateScene from "@/components/invite/peony/PeonyDateScene";
import PeonyDefs from "@/components/invite/peony/PeonyDefs";
import PeonyHero from "@/components/invite/peony/PeonyHero";
import { PAPER_VARS } from "@/components/invite/peony/peonyPalette";
import PeonyReplyCard from "@/components/invite/peony/PeonyReplyCard";
import PeonyVenueScene from "@/components/invite/peony/PeonyVenueScene";
import PetalFallCanvas from "@/components/invite/peony/PetalFallCanvas";
import SprigDivider from "@/components/invite/peony/SprigDivider";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import VelvetTimeline from "@/components/invite/velvet/VelvetTimeline";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { getPeonyAquarelleCopy } from "@/translations/peonyAquarelleCopy";
import type { InviteExperienceData } from "@/types/invite.types";

interface PeonyAquarelleExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

const LOCALE_TAG: Record<string, string> = { EN: "en-GB", DE: "de-DE", TR: "tr-TR" };

export default function PeonyAquarelleExperience({ data, copy, locale, previewMode, localeSwitch }: PeonyAquarelleExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const pa = getPeonyAquarelleCopy(locale);

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root pa-root" style={PAPER_VARS}>
      <PeonyDefs />
      <span className="vc-spotlight" aria-hidden="true" />
      <PetalFallCanvas active={revealed} />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <AquarellePrelude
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
      <PeonyHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={pa.scrollCue} play={revealed} />
      <SprigDivider />
      <PeonyDateScene
        eventDateIso={data.eventDateIso}
        localeTag={LOCALE_TAG[locale] ?? "en-GB"}
        timeLabel={data.timeLabel}
        chapter={pa.chapterDate}
        untilLabel={pa.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <SprigDivider />
      <PeonyVenueScene
        chapter={pa.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <SprigDivider />
      <VelvetTimeline chapter={pa.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <PeonyReplyCard
        chapter={pa.chapterReply}
        lead={pa.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
      />
    </div>
  );
}
