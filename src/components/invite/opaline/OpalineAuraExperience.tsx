// Needs client state for the frost reveal, scroll progress and pointer-follow tilt
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import AuraBackdrop from "@/components/invite/opaline/AuraBackdrop";
import FrostPrelude from "@/components/invite/opaline/FrostPrelude";
import OpalineDateScene from "@/components/invite/opaline/OpalineDateScene";
import OpalineHero from "@/components/invite/opaline/OpalineHero";
import { AURA_VARS, GLASS_VARS } from "@/components/invite/opaline/opalinePalette";
import OpalineTimeline from "@/components/invite/opaline/OpalineTimeline";
import OpalineVenueScene from "@/components/invite/opaline/OpalineVenueScene";
import PrismDivider from "@/components/invite/opaline/PrismDivider";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { getOpalineAuraCopy } from "@/translations/opalineAuraCopy";
import type { InviteExperienceData } from "@/types/invite.types";

interface OpalineAuraExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

const LOCALE_TAG: Record<string, string> = { EN: "en-GB", DE: "de-DE", TR: "tr-TR" };

export default function OpalineAuraExperience({ data, copy, locale, previewMode, localeSwitch }: OpalineAuraExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const oa = getOpalineAuraCopy(locale);

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root oa-root" style={AURA_VARS}>
      <AuraBackdrop progress={scrollYProgress} />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <FrostPrelude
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
      <OpalineHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={oa.scrollCue} play={revealed} />
      <PrismDivider />
      <OpalineDateScene
        eventDateIso={data.eventDateIso}
        localeTag={LOCALE_TAG[locale] ?? "en-GB"}
        timeLabel={data.timeLabel}
        chapter={oa.chapterDate}
        untilLabel={oa.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <PrismDivider />
      <OpalineVenueScene
        chapter={oa.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <PrismDivider />
      <OpalineTimeline chapter={oa.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={oa.chapterReply}
        lead={oa.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={GLASS_VARS}
      />
    </div>
  );
}
