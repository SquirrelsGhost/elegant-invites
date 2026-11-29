// Needs browser Blob/URL download for .ics calendar generation and Framer Motion spring feedback
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Check, MapPin, Share2 } from "lucide-react";
import { SITE_ORIGIN } from "@/lib/constants";
import { buildGoogleMapsUrl, buildIcsContent, buildWhatsAppShareUrl } from "@/lib/inviteUtils";
import type { Locale } from "@/lib/localeCatalog";
import type { InviteExperienceData } from "@/types/invite.types";

interface EventActionStripProps {
  data: InviteExperienceData;
  activeLocale: Locale;
  labels: {
    addToCalendar: string;
    openMaps: string;
    shareWhatsApp: string;
  };
}

export default function EventActionStrip({ data, activeLocale, labels }: EventActionStripProps) {
  const [savedIcs, setSavedIcs] = useState(false);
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
    setSavedIcs(true);
    window.setTimeout(() => setSavedIcs(false), 2000);
  }

  const pillStyle = {
    borderColor: `${data.palette.accent}55`,
    color: data.palette.ink,
    backgroundColor: `${data.palette.accent}09`,
  };

  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
      <motion.button
        type="button"
        onClick={handleDownloadIcs}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
        style={pillStyle}
      >
        {savedIcs ? (
          <Check className="h-3.5 w-3.5" strokeWidth={1.6} style={{ color: data.palette.accent }} />
        ) : (
          <CalendarPlus className="h-3.5 w-3.5" strokeWidth={1.5} style={{ color: data.palette.accent }} />
        )}
        <span>{labels.addToCalendar}</span>
      </motion.button>

      <motion.a
        href={safeMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
        style={pillStyle}
      >
        <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} style={{ color: data.palette.accent }} />
        <span>{labels.openMaps}</span>
      </motion.a>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
        style={pillStyle}
      >
        <Share2 className="h-3.5 w-3.5" strokeWidth={1.5} style={{ color: data.palette.accent }} />
        <span>{labels.shareWhatsApp}</span>
      </motion.a>
    </div>
  );
}
