// Needs client state for the henna reveal and scroll progress
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import HennaDateScene from "@/components/invite/henna/HennaDateScene";
import HennaHero from "@/components/invite/henna/HennaHero";
import { HENNA_BROWN_VARS, HENNA_SWATCHES, SAND_VARS, TERRACOTTA_VARS } from "@/components/invite/henna/hennaPalette";
import HennaPrelude from "@/components/invite/henna/HennaPrelude";
import HennaProgramme from "@/components/invite/henna/HennaProgramme";
import PeacockChair from "@/components/invite/henna/PeacockChair";
import KinaVenueBlock from "@/components/invite/kinaSuite/KinaVenueBlock";
import { useKinaStage } from "@/components/invite/kinaSuite/useKinaStage";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import { getKinaSuiteCopy } from "@/translations/kinaSuiteCopy";
import type { InviteExperienceData } from "@/types/invite.types";

interface TerracottaHennaExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

export default function TerracottaHennaExperience({ data, copy, locale, previewMode, localeSwitch }: TerracottaHennaExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useKinaStage();
  const { scrollYProgress } = useScroll();
  const th = getKinaSuiteCopy("henna", locale);
  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root th-root" style={TERRACOTTA_VARS}>
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <HennaPrelude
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
      <HennaHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={th.scrollCue} play={revealed} />

      <div className="inv-root th-block th-sand" style={SAND_VARS}>
        <HennaDateScene
          eventDateIso={data.eventDateIso}
          locale={locale}
          timeLabel={data.timeLabel}
          chapter={th.chapterDate}
          untilLabel={th.until}
          countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
        />
      </div>
      <div className="inv-root th-block th-brown" style={HENNA_BROWN_VARS}>
        <KinaVenueBlock
          chapter={th.chapterPlace}
          venueName={data.venueName}
          venueAddress={data.venueAddress}
          venueCity={data.venueCity}
          dressCodeLabel={copy.dressCodeLabel}
          dressCode={data.dressCode}
          note={data.note}
          swatches={HENNA_SWATCHES}
          actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
          Art={PeacockChair}
          titleClassName="th-title"
        />
      </div>
      <div className="inv-root th-block th-sand" style={SAND_VARS}>
        <HennaProgramme chapter={th.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      </div>
      <VelvetRsvpFinale
        chapter={th.chapterReply}
        lead={th.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={TERRACOTTA_VARS}
      />
    </div>
  );
}
