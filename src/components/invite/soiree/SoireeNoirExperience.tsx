// Needs client state for the candle prelude, scroll progress and pointer-follow candlelight
"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import SignatureActionStrip from "@/components/invite/signature/SignatureActionStrip";
import SignatureCountdown from "@/components/invite/signature/SignatureCountdown";
import SignatureRsvpForm from "@/components/invite/signature/SignatureRsvpForm";
import { useSignatureStage } from "@/components/invite/signature/useSignatureStage";
import CandlePrelude from "@/components/invite/soiree/CandlePrelude";
import KeyholeScene from "@/components/invite/soiree/KeyholeScene";
import MenuCard from "@/components/invite/soiree/MenuCard";
import SoireeDateScene from "@/components/invite/soiree/SoireeDateScene";
import SoireeHero from "@/components/invite/soiree/SoireeHero";
import { GUEST_LIST_VARS, SALON_VARS } from "@/components/invite/soiree/soireePalette";
import VelvetRsvpFinale from "@/components/invite/velvet/VelvetRsvpFinale";
import { getIntlLocale, type Locale } from "@/lib/localeCatalog";
import { getSoireeNoirCopy } from "@/translations/soireeNoirCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { InviteExperienceData } from "@/types/invite.types";

interface SoireeNoirExperienceProps {
  data: InviteExperienceData;
  copy: ITranslation["InvitePreview"];
  locale: Locale;
  previewMode: boolean;
  localeSwitch?: ReactNode;
}

export default function SoireeNoirExperience({ data, copy, locale, previewMode, localeSwitch }: SoireeNoirExperienceProps) {
  const { rootRef, revealed, preludeDone, reveal, finish, replay } = useSignatureStage();
  const { scrollYProgress } = useScroll();
  const sn = getSoireeNoirCopy(locale);

  const countdownLabels = { days: copy.countdownDays, hours: copy.countdownHours, minutes: copy.countdownMinutes, seconds: copy.countdownSeconds, eventDay: copy.eventDayLabel };
  const actionLabels = { addToCalendar: copy.addToCalendar, openMaps: copy.openMaps, shareWhatsApp: copy.shareWhatsApp };

  return (
    <div ref={rootRef} className="inv-root vc-root sn-root" style={SALON_VARS}>
      <span className="vc-spotlight" aria-hidden="true" />
      <span className="vc-grain" aria-hidden="true" />
      <motion.span className="vc-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {!preludeDone && (
          <CandlePrelude key="prelude" monogram={data.monogram} host={data.hostsLine} personal={sn.personal} lightLabel={sn.light} onReveal={reveal} onDone={finish} />
        )}
      </AnimatePresence>

      {localeSwitch && <div className="vc-locale">{localeSwitch}</div>}
      <SoireeHero hostsLine={data.hostsLine} monogram={data.monogram} headline={data.headline} eyebrow={copy.invitedEyebrow} scrollCue={sn.scrollCue} play={revealed} />
      <SoireeDateScene
        eventDateIso={data.eventDateIso}
        localeTag={getIntlLocale(locale)}
        timeLabel={data.timeLabel}
        chapter={sn.chapterDate}
        untilLabel={sn.until}
        host={data.hostsLine}
        monogram={data.monogram}
        admit={sn.admit}
        countdown={<SignatureCountdown eventDateIso={data.eventDateIso} labels={countdownLabels} />}
      />
      <KeyholeScene
        chapter={sn.chapterPlace}
        peek={sn.peek}
        venueName={data.venueName}
        venueAddress={data.venueAddress}
        venueCity={data.venueCity}
        actions={<SignatureActionStrip data={data} activeLocale={locale} labels={actionLabels} />}
      />
      <MenuCard
        chapter={sn.chapterEvening}
        title={copy.scheduleTitle}
        monogram={data.monogram}
        schedule={data.schedule}
        dressCodeLabel={copy.dressCodeLabel}
        dressCode={data.dressCode}
        note={data.note}
      />
      <VelvetRsvpFinale
        chapter={sn.chapterReply}
        lead={sn.replyLead}
        form={<SignatureRsvpForm inviteSlug={data.slug} copy={copy} disabledDemo={previewMode} bare />}
        craftedLabel={data.whiteLabel ? null : copy.craftedBadge}
        replayLabel={copy.replayEnvelope}
        onReplay={replay}
        paperVars={GUEST_LIST_VARS}
      />
    </div>
  );
}
