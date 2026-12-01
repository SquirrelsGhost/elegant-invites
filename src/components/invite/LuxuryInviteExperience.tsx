// Needs client state for envelope reveal, staggered card cascade, and bilingual guest switcher
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SparkGlyph from "@/components/home/SparkGlyph";
import EnvelopeReveal from "@/components/invite/EnvelopeReveal";
import EventActionStrip from "@/components/invite/EventActionStrip";
import EventTimelineSection from "@/components/invite/EventTimelineSection";
import InviteRsvpForm from "@/components/invite/InviteRsvpForm";
import InviteUpsellModules from "@/components/invite/InviteUpsellModules";
import LiveCountdownBar from "@/components/invite/LiveCountdownBar";
import PhotoWallLinkBanner from "@/components/invite/PhotoWallLinkBanner";
import TemplateOrnamentSvg from "@/components/invite/TemplateOrnamentSvg";
import VipGuestBanner from "@/components/invite/VipGuestBanner";
import VipGuestProvider from "@/components/invite/VipGuestContext";
import InviteLegalStrip from "@/components/legal/InviteLegalStrip";
import { LOCALE_META, type Locale } from "@/lib/localeCatalog";
import { TRANSLATIONS } from "@/translations/Translations";
import type { InviteExperienceData } from "@/types/invite.types";

interface LuxuryInviteExperienceProps {
  data: InviteExperienceData;
  startOpened?: boolean;
  previewMode?: boolean;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CORNER_POSITIONS = [
  "left-3 top-3",
  "right-3 top-3 rotate-90",
  "right-3 bottom-3 rotate-180",
  "left-3 bottom-3 -rotate-90",
] as const;

export default function LuxuryInviteExperience({
  data,
  startOpened = false,
  previewMode = false,
}: LuxuryInviteExperienceProps) {
  const [guestLocale, setGuestLocale] = useState<Locale>(data.locale);
  const activeCopy = TRANSLATIONS[guestLocale]?.InvitePreview ?? TRANSLATIONS.EN.InvitePreview;
  const p = data.palette;

  const { lang, dir } = LOCALE_META[guestLocale] ?? LOCALE_META.EN;
  const allLocales = Array.from(
    new Set([data.locale, ...(data.secondaryLocale ? [data.secondaryLocale] : []), ...(data.extraLocales ?? [])]),
  );

  return (
    <VipGuestProvider value={data.vipGuest}>
    <div dir={dir} lang={lang}>
      {data.vipGuest && <VipGuestBanner guest={data.vipGuest} locale={guestLocale} palette={p} />}
      <EnvelopeReveal
      hostsLine={data.hostsLine}
      monogram={data.monogram}
      dateLabel={data.dateLabel}
      envelopeBg={data.envelopeBg}
      waxColor={data.waxColor}
      palette={p}
      envelopeStyle={data.envelopeStyle}
      tapToOpenLabel={activeCopy.tapToOpen}
      replayLabel={activeCopy.replayEnvelope}
      startOpened={startOpened}
    >
      <div
        className="mx-auto max-w-xl rounded-[2.25rem] p-2 shadow-[0_36px_90px_-28px_rgba(0,0,0,0.55)]"
        style={{
          backgroundColor: `${p.accent}1F`,
          boxShadow: `inset 0 0 0 1px ${p.accent}55, 0 36px 90px -28px rgba(0,0,0,0.5)`,
        }}
      >
        <div
          className="rounded-[calc(2.25rem-0.5rem)] border p-4 sm:p-8"
          style={{ backgroundColor: p.surface, color: p.ink, borderColor: p.border }}
        >
          {allLocales.length > 1 && (
            <div className="mb-4 flex flex-wrap justify-end gap-1 rounded-full p-0.5">
              {allLocales.map((loc) => {
                const active = guestLocale === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setGuestLocale(loc)}
                    className="relative cursor-pointer rounded-full border px-3 py-0.5 text-[10px] font-semibold tracking-wider"
                    style={{
                      borderColor: active ? p.accent : p.border,
                      color: active ? "#ffffff" : p.ink,
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="guest-locale-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: p.accent }}
                      />
                    )}
                    <span className="relative z-10">{loc}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div
            className="relative rounded-[1.5rem] border px-5 py-8 text-center sm:px-8 sm:py-10"
            style={{ borderColor: `${p.accent}66` }}
          >
            {CORNER_POSITIONS.map((pos) => (
              <svg
                key={pos}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={`pointer-events-none absolute h-5 w-5 opacity-70 ${pos}`}
              >
                <path d="M2 16V4a2 2 0 0 1 2-2h12" stroke={p.accent} strokeWidth="1" />
                <circle cx="5" cy="5" r="1.2" fill={p.accent} />
              </svg>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="flex justify-center"
            >
              <TemplateOrnamentSvg style={data.ornament} accent={p.accent} animated className="h-10 w-28" />
            </motion.div>

            <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.34em]" style={{ color: p.accent }}>
              {data.monogram} · {data.templateName}
            </p>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.04, ease: EDITORIAL_EASE }}
              className="font-editorial mt-4 text-4xl font-semibold leading-[1.06] sm:text-5xl"
            >
              {data.hostsLine}
            </motion.h1>
            <p className="mt-3 text-sm leading-relaxed opacity-85">{data.headline}</p>

            <LiveCountdownBar
              eventDateIso={data.eventDateIso}
              palette={p}
              labels={{
                days: activeCopy.countdownDays,
                hours: activeCopy.countdownHours,
                minutes: activeCopy.countdownMinutes,
                seconds: activeCopy.countdownSeconds,
                eventDay: activeCopy.eventDayLabel,
              }}
            />

            <div className="mx-auto my-6 flex items-center justify-center gap-2.5">
              <span className="h-px w-10" style={{ backgroundColor: `${p.accent}88` }} />
              <SparkGlyph className="h-2.5 w-2.5" style={{ color: p.accent }} />
              <span className="h-px w-10" style={{ backgroundColor: `${p.accent}88` }} />
            </div>

            <p className="font-editorial text-xl font-semibold">{data.dateLabel}</p>
            {data.timeLabel && <p className="mt-1 text-xs opacity-75">{data.timeLabel}</p>}

            <p className="mt-4 text-sm font-semibold">{data.venueName}</p>
            {data.venueAddress && <p className="mt-0.5 text-xs opacity-75">{data.venueAddress}</p>}
            <p className="text-xs opacity-75">{data.venueCity}</p>

            {data.dressCode && (
              <p className="mt-4 text-xs italic opacity-85">
                <span className="font-semibold not-italic">{activeCopy.dressCodeLabel}:</span> {data.dressCode}
              </p>
            )}
            {data.note && <p className="mt-3 text-xs leading-relaxed opacity-75">{data.note}</p>}

            <EventActionStrip
              data={data}
              activeLocale={guestLocale}
              labels={{
                addToCalendar: activeCopy.addToCalendar,
                openMaps: activeCopy.openMaps,
                shareWhatsApp: activeCopy.shareWhatsApp,
              }}
            />
          </div>

          <EventTimelineSection title={activeCopy.scheduleTitle} schedule={data.schedule} palette={p} />

          <InviteRsvpForm inviteSlug={data.slug} palette={p} copy={activeCopy} locale={guestLocale} disabledDemo={previewMode} />

          {data.photoLimit !== 0 && !previewMode && (
            <PhotoWallLinkBanner slug={data.slug} locale={guestLocale} palette={p} />
          )}

          <InviteUpsellModules data={data} locale={guestLocale} />

          <div className="mt-8 border-t pt-4 text-center" style={{ borderColor: p.border }}>
            {!data.whiteLabel && (
              <Link href="/?ref=invite" className="mb-2 inline-block text-[11px] tracking-wide opacity-70 transition-opacity hover:opacity-100">
                {activeCopy.craftedBadge}
              </Link>
            )}
            <InviteLegalStrip locale={guestLocale} />
          </div>
        </div>
      </div>
    </EnvelopeReveal>
    </div>
    </VipGuestProvider>
  );
}
