// Needs browser Blob/URL download for .ics calendar generation
"use client";

import { CalendarPlus, MapPin, Share2 } from "lucide-react";
import { buildGoogleMapsUrl, buildIcsContent, buildWhatsAppShareUrl } from "@/lib/inviteUtils";
import { SITE_ORIGIN } from "@/lib/constants";
import type { Locale } from "@/lib/localeCatalog";
import type { InviteExperienceData } from "@/types/invite.types";

interface SignatureActionStripProps {
  data: InviteExperienceData;
  activeLocale: Locale;
  labels: {
    addToCalendar: string;
    openMaps: string;
    shareWhatsApp: string;
  };
}

export default function SignatureActionStrip({ data, activeLocale, labels }: SignatureActionStripProps) {
  const safeMapsUrl = buildGoogleMapsUrl(data.venueName, data.venueCity, data.mapsUrl);
  const inviteUrl = `${SITE_ORIGIN}/i/${data.slug}`;
  const whatsappUrl = buildWhatsAppShareUrl(inviteUrl, data.hostsLine, activeLocale);

  function handleDownloadIcs() {
    const ics = buildIcsContent(data);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${data.slug}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
      <button
        type="button"
        onClick={handleDownloadIcs}
        className="inv-chip"
      >
        <CalendarPlus className="h-3.5 w-3.5" />
        {labels.addToCalendar}
      </button>

      <a
        href={safeMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inv-chip"
      >
        <MapPin className="h-3.5 w-3.5" />
        {labels.openMaps}
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inv-chip"
      >
        <Share2 className="h-3.5 w-3.5" />
        {labels.shareWhatsApp}
      </a>
    </div>
  );
}
