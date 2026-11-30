// Needs interactive checkbox change handler and localized legal links for checkout consent
"use client";

import Link from "next/link";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";

interface CheckoutConsentNoticeProps {
  locale: Locale;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string | null;
  compact?: boolean;
}

export default function CheckoutConsentNotice({
  locale,
  checked,
  onChange,
  error,
  compact = false,
}: CheckoutConsentNoticeProps) {
  const ui = getLegalUiCopy(locale);
  const linkCls = "font-semibold underline decoration-[var(--accent)]/60 underline-offset-2 hover:text-[var(--ink)]";

  return (
    <div
      className={`rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60 text-xs text-[var(--ink-muted)] ${
        compact ? "p-3" : "mx-auto max-w-3xl p-4"
      }`}
    >
      <p className="text-[11px] font-medium text-[var(--ink)]">{ui.finalPriceNotice}</p>
      <label className="mt-2 flex cursor-pointer items-start gap-2.5 leading-relaxed">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent)]"
        />
        <span>
          {ui.checkoutConsentPrefix}{" "}
          <Link href={buildLocalizedPath("/terms", locale)} target="_blank" className={linkCls}>
            {ui.checkoutTermsLabel}
          </Link>{" "}
          &amp;{" "}
          <Link href={buildLocalizedPath("/privacy", locale)} target="_blank" className={linkCls}>
            {ui.checkoutPrivacyLabel}
          </Link>{" "}
          {ui.checkoutConsentMiddle}{" "}
          <Link href={buildLocalizedPath("/withdrawal", locale)} target="_blank" className={linkCls}>
            {ui.checkoutWithdrawalLabel}
          </Link>
          {ui.checkoutConsentSuffix}
        </span>
      </label>
      {error && <p className="mt-2 font-medium text-amber-600 dark:text-amber-400">{error}</p>}
    </div>
  );
}
