import { Sparkles } from "lucide-react";
import type { Locale } from "@/lib/localeCatalog";
import { getUpsellCopy } from "@/translations/upsellCopy";
import type { InvitationPalette } from "@/types/invite.types";
import type { VipGuestContextData } from "@/types/upsell.types";

interface VipGuestBannerProps {
  guest: VipGuestContextData;
  locale: Locale;
  palette: InvitationPalette;
}

export default function VipGuestBanner({ guest, locale, palette }: VipGuestBannerProps) {
  const copy = getUpsellCopy(locale).guestModules;

  return (
    <div
      className="mx-auto mb-4 max-w-xl rounded-2xl border px-5 py-4 text-center shadow-xs"
      style={{ backgroundColor: palette.surface, borderColor: `${palette.accent}66`, color: palette.ink }}
    >
      <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em]" style={{ color: palette.accent }}>
        <Sparkles className="h-3 w-3" /> {copy.vipEyebrow}
      </p>
      <p className="font-editorial mt-1 text-2xl font-semibold">{guest.name}</p>
      {guest.vipNote && <p className="mt-1 text-xs opacity-80">{guest.vipNote}</p>}
      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium opacity-85">
        <span>
          {copy.vipSeatsLabel}: <strong>{guest.maxGuests}</strong>
        </span>
        {guest.tableLabel && (
          <span>
            · {copy.vipTableLabel}: <strong>{guest.tableLabel}</strong>
          </span>
        )}
      </div>
    </div>
  );
}
