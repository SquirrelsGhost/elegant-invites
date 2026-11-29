// Needs client state for the lattice reveal, scroll progress and pointer-follow light
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import AlhambraDateScene from "@/components/invite/alhambra/AlhambraDateScene";
import AlhambraHero from "@/components/invite/alhambra/AlhambraHero";
import { NIGHT_VARS, PLASTER_VARS } from "@/components/invite/alhambra/alhambraPalette";
import AlhambraSky from "@/components/invite/alhambra/AlhambraSky";
import AlhambraTimeline from "@/components/invite/alhambra/AlhambraTimeline";
import AlhambraVenueScene from "@/components/invite/alhambra/AlhambraVenueScene";
import LatticePrelude from "@/components/invite/alhambra/LatticePrelude";
import StarDivider from "@/components/invite/alhambra/StarDivider";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import type { Locale } from "@/lib/localeCatalog";
import { getAlhambraSapphireCopy } from "@/translations/alhambraSapphireCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { InviteExperienceData } from "@/types/invite.types";

interface AlhambraSapphireExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

const LOCALE_TAG: Record<string, string> = { EN: "en-GB", DE: "de-DE", TR: "tr-TR" };

export default function AlhambraSapphireExperience({ data, copy, locale, previewMode, localeSwitch }: AlhambraSapphireExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const as = getAlhambraSapphireCopy(locale);

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root as-root" style={NIGHT_VARS}>
      <AlhambraSky />
      <span className="vc-spotlight" aria-hidden="true" />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <LatticePrelude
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
      <AlhambraHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={as.scrollCue} play={revealed} />
      <StarDivider />
      <AlhambraDateScene
        eventDateIso={data.eventDateIso}
        localeTag={LOCALE_TAG[locale] ?? "en-GB"}
        timeLabel={data.timeLabel}
        chapter={as.chapterDate}
        untilLabel={as.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <StarDivider />
      <AlhambraVenueScene
        chapter={as.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <StarDivider />
      <AlhambraTimeline chapter={as.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={as.chapterReply}
        lead={as.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={PLASTER_VARS}
      />
    </div>
  );
}
