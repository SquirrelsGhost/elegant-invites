// Needs client state to append freshly uploaded guest photos live to the wall
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Images, Sparkles } from "lucide-react";
import PhotoWallGallery from "@/components/invite/PhotoWallGallery";
import PhotoWallUploadCard from "@/components/invite/PhotoWallUploadCard";
import InviteLegalStrip from "@/components/legal/InviteLegalStrip";
import { LOCALE_META, type Locale } from "@/lib/localeCatalog";
import { buildLocalizedPath } from "@/lib/seoLocales";
import type { PhotoWallCopy } from "@/translations/photoWallCopy";
import type { GuestPhotoMeta, InvitationPalette } from "@/types/invite.types";

interface PhotoWallExperienceProps {
  slug: string;
  hostsLine: string;
  dateLabel: string;
  locale: Locale;
  palette: InvitationPalette;
  isDemo: boolean;
  photoLimit: number | "unlimited";
  initialPhotos: readonly GuestPhotoMeta[];
  copy: PhotoWallCopy;
}

export default function PhotoWallExperience({
  slug,
  hostsLine,
  dateLabel,
  locale,
  palette,
  isDemo,
  photoLimit,
  initialPhotos,
  copy,
}: PhotoWallExperienceProps) {
  const [photos, setPhotos] = useState<GuestPhotoMeta[]>([...initialPhotos]);
  const { lang, dir } = LOCALE_META[locale] ?? LOCALE_META.EN;
  const enabled = isDemo || photoLimit !== 0;

  return (
    <div dir={dir} lang={lang} className="min-h-screen px-4 py-10 sm:px-6 sm:py-14" style={{ backgroundColor: palette.surface, color: palette.ink }}>
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={buildLocalizedPath(`/i/${slug}`, locale)}
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-80"
            style={{ borderColor: palette.border }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{copy.backToInvite}</span>
          </Link>
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
            style={{ borderColor: palette.border, color: palette.accent }}
          >
            <Images className="h-3.5 w-3.5" />
            {photos.length} / {photoLimit === "unlimited" ? copy.unlimitedLabel : photoLimit} {copy.photosCountLabel}
          </span>
        </div>

        <header className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em]" style={{ color: palette.accent }}>
            {copy.eyebrow} · {dateLabel}
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-semibold sm:text-5xl">{hostsLine}</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm opacity-80">{copy.subtitle}</p>
        </header>

        {isDemo ? (
          <div className="flex items-center justify-center gap-2 rounded-2xl border px-5 py-4 text-center text-xs font-medium" style={{ borderColor: palette.accent }}>
            <Sparkles className="h-4 w-4 shrink-0" style={{ color: palette.accent }} />
            <span>{copy.demoNotice}</span>
          </div>
        ) : !enabled ? (
          <div className="rounded-2xl border px-5 py-6 text-center text-sm" style={{ borderColor: palette.border }}>
            {copy.upgradeNotice}
          </div>
        ) : (
          <PhotoWallUploadCard
            slug={slug}
            locale={locale}
            palette={palette}
            copy={copy}
            onUploaded={(photo) => setPhotos((prev) => [photo, ...prev])}
          />
        )}

        <PhotoWallGallery photos={photos} copy={copy} />

        <InviteLegalStrip locale={locale} className="pt-4" />
      </div>
    </div>
  );
}
