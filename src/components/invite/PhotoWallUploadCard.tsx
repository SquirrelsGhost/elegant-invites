// Needs client file input, image rights confirmation, canvas compression, and multipart upload state
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Camera, UploadCloud } from "lucide-react";
import { compressImageForUpload } from "@/lib/clientImageCompress";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import type { PhotoWallCopy } from "@/translations/photoWallCopy";
import type { GuestPhotoMeta, InvitationPalette } from "@/types/invite.types";

interface PhotoWallUploadCardProps {
  slug: string;
  locale?: Locale;
  palette: InvitationPalette;
  copy: PhotoWallCopy;
  onUploaded: (photo: GuestPhotoMeta) => void;
}

export default function PhotoWallUploadCard({
  slug,
  locale = "EN",
  palette,
  copy,
  onUploaded,
}: PhotoWallUploadCardProps) {
  const [guestName, setGuestName] = useState("");
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const legalUi = getLegalUiCopy(locale);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!file) {
      setError(copy.choosePhotoLabel);
      return;
    }
    if (!rightsConfirmed) {
      setError(legalUi.photoRightsError);
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const compressed = await compressImageForUpload(file);
      const fd = new FormData();
      fd.set("slug", slug);
      fd.set("guestName", guestName);
      if (caption.trim()) fd.set("caption", caption.trim());
      if (compressed.width > 0) fd.set("width", String(compressed.width));
      if (compressed.height > 0) fd.set("height", String(compressed.height));
      fd.set("file", compressed.blob, compressed.fileName);

      const res = await fetch("/api/photos", { method: "POST", body: fd });
      const json = (await res.json()) as { success?: boolean; data?: { photo?: GuestPhotoMeta }; error?: string };
      if (!json.success || !json.data?.photo) {
        setError(json.error ?? "Upload failed.");
        return;
      }
      onUploaded(json.data.photo);
      setCaption("");
      setFile(null);
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
    }
  }

  const inputCls = "w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none transition-colors";

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      className="rounded-3xl border p-6 shadow-sm"
      style={{ backgroundColor: palette.surface, borderColor: palette.border, color: palette.ink }}
    >
      <div className="flex items-center gap-2">
        <Camera className="h-4 w-4" style={{ color: palette.accent }} />
        <h2 className="font-editorial text-2xl font-semibold">{copy.uploadTitle}</h2>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <input
          required
          minLength={2}
          maxLength={60}
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder={copy.guestNameLabel}
          className={inputCls}
          style={{ borderColor: palette.border }}
        />
        <input
          maxLength={180}
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder={copy.captionLabel}
          className={inputCls}
          style={{ borderColor: palette.border }}
        />
      </div>
      <label
        className="mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-3 text-xs transition-opacity hover:opacity-85"
        style={{ borderColor: palette.accent }}
      >
        <span className="truncate font-medium">{file ? file.name : copy.choosePhotoLabel}</span>
        <UploadCloud className="h-4 w-4 shrink-0" style={{ color: palette.accent }} />
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>

      <label className="mt-3 flex cursor-pointer items-start gap-2 text-[11px] leading-relaxed opacity-85">
        <input
          type="checkbox"
          checked={rightsConfirmed}
          onChange={(e) => {
            setRightsConfirmed(e.target.checked);
            if (e.target.checked) setError(null);
          }}
          className="mt-0.5 h-3.5 w-3.5 shrink-0 cursor-pointer"
        />
        <span>
          {legalUi.photoRightsConfirm}{" "}
          <Link href={buildLocalizedPath("/privacy", locale)} target="_blank" className="underline">
            {legalUi.checkoutPrivacyLabel}
          </Link>{" "}
          · {legalUi.photoPrivacyHint}
        </span>
      </label>

      {error && <p className="mt-2 text-xs font-medium text-amber-600">{error}</p>}
      <button
        type="submit"
        disabled={uploading}
        className="mt-4 w-full cursor-pointer rounded-full py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-opacity disabled:opacity-60"
        style={{ backgroundColor: palette.accent }}
      >
        {uploading ? copy.uploadingLabel : copy.uploadCta}
      </button>
    </form>
  );
}
