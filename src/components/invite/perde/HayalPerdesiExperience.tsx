// Needs client state for the lamp-lit opening, page progress and pointer-follow light
"use client";

import type { ReactNode } from "react";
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
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import { getIntlLocale, type Locale } from "@/lib/localeCatalog";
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

export default function HayalPerdesiExperience({ data, copy, locale, previewMode, localeSwitch }: HayalPerdesiExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const hp = getHayalPerdesiCopy(locale);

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
        localeTag={getIntlLocale(locale)}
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
