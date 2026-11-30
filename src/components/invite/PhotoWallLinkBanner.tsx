import Link from "next/link";
import { Camera } from "lucide-react";
import type { Locale } from "@/lib/localeCatalog";
import { getPhotoWallCopy } from "@/translations/photoWallCopy";
import type { InvitationPalette } from "@/types/invite.types";

interface PhotoWallLinkBannerProps {
  slug: string;
  locale: Locale;
  palette: InvitationPalette;
}

export default function PhotoWallLinkBanner({ slug, locale, palette }: PhotoWallLinkBannerProps) {
  const copy = getPhotoWallCopy(locale);
  return (
    <div className="mt-6 flex justify-center">
      <Link
        href={`/i/${slug}/photos`}
        className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wider transition-transform hover:scale-[1.02]"
        style={{ borderColor: palette.accent, color: palette.ink, backgroundColor: `${palette.accent}14` }}
      >
        <Camera className="h-3.5 w-3.5" style={{ color: palette.accent }} />
        <span>{copy.openWallCta}</span>
      </Link>
    </div>
  );
}
