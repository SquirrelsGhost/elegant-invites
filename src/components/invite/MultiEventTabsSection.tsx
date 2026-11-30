// Needs active tab state to switch between linked celebrations (e.g. Kina, Ceremony, Reception)
"use client";

import { useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { buildGoogleMapsUrl } from "@/lib/inviteUtils";
import type { Locale } from "@/lib/localeCatalog";
import { getUpsellCopy } from "@/translations/upsellCopy";
import type { InvitationPalette } from "@/types/invite.types";
import type { SubEventItem } from "@/types/upsell.types";

interface MultiEventTabsSectionProps {
  subEvents: readonly SubEventItem[];
  locale: Locale;
  palette: InvitationPalette;
}

export default function MultiEventTabsSection({ subEvents, locale, palette }: MultiEventTabsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  if (subEvents.length === 0) return null;

  const copy = getUpsellCopy(locale).guestModules;
  const current = subEvents[activeIdx] ?? subEvents[0];
  const mapsHref = buildGoogleMapsUrl(current.venueName, current.venueCity, current.mapsUrl);

  return (
    <div
      className="mx-auto mt-6 max-w-xl rounded-[1.75rem] border p-6 text-center"
      style={{ backgroundColor: palette.surface, borderColor: palette.border, color: palette.ink }}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em]" style={{ color: palette.accent }}>
        {copy.multiEventEyebrow}
      </p>
      <h2 className="font-editorial mt-1.5 text-2xl font-semibold">{copy.multiEventTitle}</h2>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {subEvents.map((evt, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={evt.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors"
              style={{
                borderColor: active ? palette.accent : palette.border,
                backgroundColor: active ? palette.accent : "transparent",
                color: active ? "#ffffff" : palette.ink,
              }}
            >
              {evt.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl border p-4 text-center" style={{ borderColor: `${palette.accent}44` }}>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: palette.accent }}>
          <Calendar className="h-3.5 w-3.5" />
          <span>{[current.dateLabel, current.timeLabel].filter(Boolean).join(" · ")}</span>
        </p>
        {current.venueName && <p className="mt-2 text-sm font-semibold">{current.venueName}</p>}
        {(current.venueAddress || current.venueCity) && (
          <p className="mt-0.5 text-xs opacity-75">{[current.venueAddress, current.venueCity].filter(Boolean).join(", ")}</p>
        )}
        {current.dressCode && <p className="mt-2 text-xs italic opacity-80">{current.dressCode}</p>}
        {current.venueName && (
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[11px] font-semibold"
            style={{ borderColor: palette.border, color: palette.ink }}
          >
            <MapPin className="h-3 w-3" style={{ color: palette.accent }} /> Maps
          </a>
        )}
      </div>
    </div>
  );
}
