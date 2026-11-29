// Needs client state for the rose reveal, scroll progress and pointer-follow light
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import GardenPavilion from "@/components/invite/gul/GardenPavilion";
import { BLUSH_VARS, GUL_SWATCHES, WINE_VARS } from "@/components/invite/gul/gulPalette";
import PetalCanvas from "@/components/invite/gul/PetalCanvas";
import RoseDateScene from "@/components/invite/gul/RoseDateScene";
import RoseDivider from "@/components/invite/gul/RoseDivider";
import RoseHero from "@/components/invite/gul/RoseHero";
import RosePrelude from "@/components/invite/gul/RosePrelude";
import VineTimeline from "@/components/invite/gul/VineTimeline";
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

interface GulBahcesiExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

export default function GulBahcesiExperience({ data, copy, locale, previewMode, localeSwitch }: GulBahcesiExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useKinaStage();
  const { scrollYProgress } = useScroll();
  const gb = getKinaSuiteCopy("gul", locale);
  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root gb-root" style={BLUSH_VARS}>
      <span className="vc-spotlight" aria-hidden="true" />
      <PetalCanvas burst={revealed} />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <RosePrelude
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
      <RoseHero hostsLine={data.hostsLine} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={gb.scrollCue} play={revealed} />
      <RoseDivider />
      <RoseDateScene
        eventDateIso={data.eventDateIso}
        locale={locale}
        timeLabel={data.timeLabel}
        chapter={gb.chapterDate}
        untilLabel={gb.until}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <RoseDivider />
      <KinaVenueBlock
        chapter={gb.chapterPlace}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
        swatches={GUL_SWATCHES}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
        Art={GardenPavilion}
      />
      <RoseDivider />
      <VineTimeline chapter={gb.chapterEvening} title={copy.scheduleTitle} schedule={data.schedule} />
      <VelvetRsvpFinale
        chapter={gb.chapterReply}
        lead={gb.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={WINE_VARS}
      />
    </div>
  );
}
