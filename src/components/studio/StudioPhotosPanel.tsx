// Needs fetch() and delete moderation state for the host's Guest Photo Wall
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Images } from "lucide-react";
import PhotoWallGallery from "@/components/invite/PhotoWallGallery";
import QrCodeCard from "@/components/studio/QrCodeCard";
import { SITE_ORIGIN } from "@/lib/constants";
import type { Locale } from "@/lib/localeCatalog";
import { getPhotoWallCopy } from "@/translations/photoWallCopy";
import type { GuestPhotoMeta } from "@/types/invite.types";

interface StudioPhotosPanelProps {
  invitationId: string | null;
  slug: string;
  locale: Locale;
}

export default function StudioPhotosPanel({ invitationId, slug, locale }: StudioPhotosPanelProps) {
  const copy = getPhotoWallCopy(locale);
  const [photos, setPhotos] = useState<GuestPhotoMeta[]>([]);
  const [limit, setLimit] = useState<number | "unlimited">(0);
  const [loading, setLoading] = useState(false);

  const wallUrl = `${SITE_ORIGIN}/i/${slug}/photos`;

  useEffect(() => {
    if (!invitationId) return;
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/studio/invitations/${invitationId}/photos`);
        const json = (await res.json()) as {
          success?: boolean;
          data?: { limit: number | "unlimited"; photos: GuestPhotoMeta[] };
        };
        if (active && json.success && json.data) {
          setPhotos(json.data.photos);
          setLimit(json.data.limit);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [invitationId]);

  async function handleDelete(photoId: string) {
    if (!invitationId) return;
    const res = await fetch(`/api/studio/invitations/${invitationId}/photos?photoId=${encodeURIComponent(photoId)}`, {
      method: "DELETE",
    });
    const json = (await res.json()) as { success?: boolean };
    if (json.success) {
      setPhotos((prev) => prev.filter((p) => p.id !== photoId));
    }
  }

  if (!invitationId) {
    return (
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
        Save your draft first to view your Guest Photo Wall & printable Table QR code.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--ink)]">
            <Images className="h-4 w-4 text-[var(--accent)]" />
            <span>
              {photos.length} / {limit === "unlimited" ? copy.unlimitedLabel : limit} {copy.photosCountLabel}
            </span>
          </div>
          <Link
            href={`/i/${slug}/photos`}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)]"
          >
            <span>{copy.openWallCta}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {limit === 0 && (
          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-[var(--ink)]">
            {copy.upgradeNotice}
          </div>
        )}

        {loading ? (
          <p className="p-6 text-sm text-[var(--ink-muted)]">Loading guest photos…</p>
        ) : (
          <PhotoWallGallery photos={photos} copy={copy} onDelete={(id) => void handleDelete(id)} />
        )}
      </div>

      <div className="lg:col-span-4">
        <QrCodeCard url={wallUrl} slug={slug} title={copy.tableQrTitle} downloadSuffix="photos-qr" />
      </div>
    </div>
  );
}
