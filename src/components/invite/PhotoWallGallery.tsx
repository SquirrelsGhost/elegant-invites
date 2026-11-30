// Needs lightbox modal state and optional host moderation actions
"use client";

import { useState } from "react";
import { Download, Trash2, X } from "lucide-react";
import type { PhotoWallCopy } from "@/translations/photoWallCopy";
import type { GuestPhotoMeta } from "@/types/invite.types";

interface PhotoWallGalleryProps {
  photos: readonly GuestPhotoMeta[];
  copy: PhotoWallCopy;
  onDelete?: (photoId: string) => void;
}

export default function PhotoWallGallery({ photos, copy, onDelete }: PhotoWallGalleryProps) {
  const [selected, setSelected] = useState<GuestPhotoMeta | null>(null);

  if (photos.length === 0) {
    return (
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/75 p-10 text-center text-sm text-[var(--ink-muted)]">
        {copy.emptyState}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs"
          >
            <button
              type="button"
              onClick={() => setSelected(photo)}
              className="block aspect-[4/5] w-full cursor-pointer overflow-hidden bg-black/5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.imageUrl}
                alt={photo.caption || photo.guestName}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs">
              <div className="min-w-0">
                <p className="truncate font-semibold text-[var(--ink)]">{photo.guestName}</p>
                {photo.caption && <p className="truncate text-[11px] text-[var(--ink-muted)]">{photo.caption}</p>}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <a
                  href={photo.imageUrl}
                  download={`${photo.id}.jpg`}
                  aria-label={copy.downloadLabel}
                  className="rounded-full p-1.5 text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
                {onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(photo.id)}
                    aria-label={copy.deletePhotoLabel}
                    className="cursor-pointer rounded-full p-1.5 text-rose-500 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-3xl bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 cursor-pointer rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={selected.imageUrl} alt={selected.caption || selected.guestName} className="max-h-[76vh] w-auto object-contain" />
            <div className="flex items-center justify-between gap-4 px-5 py-3 text-xs">
              <div>
                <p className="font-semibold">{selected.guestName}</p>
                {selected.caption && <p className="text-[var(--ink-muted)]">{selected.caption}</p>}
              </div>
              <a
                href={selected.imageUrl}
                download={`${selected.id}.jpg`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-1.5 font-semibold text-[var(--bg)]"
              >
                <Download className="h-3.5 w-3.5" /> {copy.downloadLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
