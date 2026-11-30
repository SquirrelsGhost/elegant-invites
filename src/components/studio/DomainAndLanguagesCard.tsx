// Needs interactive selection for 3+ extra languages and custom domain preference
"use client";

import { Globe } from "lucide-react";
import { ALL_LOCALES, type Locale } from "@/lib/localeCatalog";
import type { UpsellCopy } from "@/translations/upsellCopy";

interface DomainAndLanguagesCardProps {
  primaryLocale: Locale;
  secondaryLocale: Locale | null;
  extraLocales: readonly Locale[];
  customDomain: string;
  extraLangUnlocked: boolean;
  domainUnlocked: boolean;
  copy: UpsellCopy;
  onUpdate: (extraLocales: Locale[], customDomain: string) => void;
}

export default function DomainAndLanguagesCard({
  primaryLocale,
  secondaryLocale,
  extraLocales,
  customDomain,
  extraLangUnlocked,
  domainUnlocked,
  copy,
  onUpdate,
}: DomainAndLanguagesCardProps) {
  function toggleLocale(loc: Locale) {
    const next: Locale[] = extraLocales.includes(loc)
      ? extraLocales.filter((l) => l !== loc)
      : extraLocales.length < 4
        ? [...extraLocales, loc]
        : [...extraLocales];
    onUpdate(next, customDomain);
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
          <Globe className="h-4 w-4 text-[var(--accent)]" /> {copy.addons["extra-languages"].name} & {copy.addons["custom-domain"].name}
        </span>
        <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
          {extraLangUnlocked ? copy.studioExtras.unlockedBadge : "+€12"} · {domainUnlocked ? copy.studioExtras.unlockedBadge : "+€49"}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {ALL_LOCALES.filter((l) => l !== primaryLocale && l !== secondaryLocale).map((loc) => {
          const active = extraLocales.includes(loc);
          return (
            <button
              key={loc}
              type="button"
              onClick={() => toggleLocale(loc)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                active ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--border)] text-[var(--ink-muted)]"
              }`}
            >
              {loc}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-[11px] font-semibold text-[var(--ink-muted)]">{copy.addons["custom-domain"].name}</label>
        <input
          value={customDomain}
          onChange={(e) => onUpdate([...extraLocales], e.target.value)}
          placeholder="aylin-and-emre.de"
          className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
        />
      </div>
    </div>
  );
}
