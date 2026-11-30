import Link from "next/link";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";

interface InviteLegalStripProps {
  locale: Locale;
  className?: string;
}

export default function InviteLegalStrip({ locale, className = "" }: InviteLegalStripProps) {
  const ui = getLegalUiCopy(locale);

  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 text-[11px] opacity-65 ${className}`}>
      <Link href={buildLocalizedPath("/legal", locale)} className="underline-offset-2 hover:underline">
        {ui.guestLegalLabel}
      </Link>
      <span aria-hidden="true">·</span>
      <Link href={buildLocalizedPath("/privacy", locale)} className="underline-offset-2 hover:underline">
        {ui.guestPrivacyLabel}
      </Link>
    </div>
  );
}
