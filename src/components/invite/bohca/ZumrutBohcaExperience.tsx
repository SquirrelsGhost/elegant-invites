// Needs client state for the bohça reveal, scroll progress and pointer-follow light
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import BohcaDateScene from "@/components/invite/bohca/BohcaDateScene";
import BohcaHero from "@/components/invite/bohca/BohcaHero";
import { BOHCA_SWATCHES, EMERALD_VARS, SATIN_PAPER_VARS } from "@/components/invite/bohca/bohcaPalette";
import BohcaPrelude from "@/components/invite/bohca/BohcaPrelude";
import KaranfilDivider from "@/components/invite/bohca/KaranfilDivider";
import RevakArcade from "@/components/invite/bohca/RevakArcade";
import SimCanvas from "@/components/invite/bohca/SimCanvas";
import KinaVenueBlock from "@/components/invite/kinaSuite/KinaVenueBlock";
import { useKinaStage } from "@/components/invite/kinaSuite/useKinaStage";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import VelvetTimeline from "@/components/invite/velvet/VelvetTimeline";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { getKinaSuiteCopy } from "@/translations/kinaSuiteCopy";
import type { InviteExperienceData } from "@/types/invite.types";

interface ZumrutBohcaExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

export default function ZumrutBohcaExperience({ data, copy, locale, previewMode, localeSwitch }: ZumrutBohcaExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useKinaStage();
  const { scrollYProgress } = useScroll();
  const zb = getKinaSuiteCopy("bohca", locale);
  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root zb-root" style={EMERALD_VARS}>
      <span className="zb-damask" aria-hidden="true" />
      <span className="vc-spotlight" aria-hidden="true" />
      <SimCanvas />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <BohcaPrelude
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
      <BohcaHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={zb.scrollCue} play={revealed} />
      <KaranfilDivider />
      <BohcaDateScene
        eventDateIso={data.eventDateIso}
        locale={locale}
        timeLabel={data.timeLabel}
        chapter={zb.chapterDate}
        untilLabel={zb.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <KaranfilDivider />
      <KinaVenueBlock
        chapter={zb.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        swatches={BOHCA_SWATCHES}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
        Art={RevakArcade}
      />
      <KaranfilDivider />
      <VelvetTimeline chapter={zb.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={zb.chapterReply}
        lead={zb.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={SATIN_PAPER_VARS}
      />
    </div>
  );
}
