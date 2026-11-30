// Needs client search state and POST /api/seating-lookup for venue table lookup
"use client";

import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import type { Locale } from "@/lib/localeCatalog";
import { getUpsellCopy } from "@/translations/upsellCopy";
import type { InvitationPalette } from "@/types/invite.types";

interface SeatingLookupSectionProps {
  inviteSlug: string;
  locale: Locale;
  palette: InvitationPalette;
}

interface SeatingMatch {
  name: string;
  tableLabel: string;
}

export default function SeatingLookupSection({ inviteSlug, locale, palette }: SeatingLookupSectionProps) {
  const copy = getUpsellCopy(locale).guestModules;
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState<SeatingMatch[] | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLookup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (query.trim().length < 3) return;
    setLoading(true);
    try {
      const res = await fetch("/api/seating-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inviteSlug, query }),
      });
      const json = (await res.json()) as { success?: boolean; data?: { matches: SeatingMatch[] } };
      setMatches(json.success && json.data ? json.data.matches : []);
    } catch {
      setMatches([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="mx-auto mt-6 max-w-xl rounded-[1.75rem] border p-6 text-center"
      style={{ backgroundColor: palette.surface, borderColor: palette.border, color: palette.ink }}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em]" style={{ color: palette.accent }}>
        {copy.seatingEyebrow}
      </p>
      <h2 className="font-editorial mt-1.5 text-2xl font-semibold">{copy.seatingTitle}</h2>
      <p className="mt-1 text-xs opacity-75">{copy.seatingSubtitle}</p>

      <form onSubmit={(e) => void handleLookup(e)} className="mt-4 flex flex-wrap gap-2">
        <input
          value={query}
          minLength={3}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={copy.seatingPlaceholder}
          className="min-w-[180px] flex-1 rounded-full border bg-transparent px-4 py-2 text-xs outline-none"
          style={{ borderColor: palette.border, color: palette.ink }}
        />
        <button
          type="submit"
          disabled={loading || query.trim().length < 3}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold text-white"
          style={{ backgroundColor: palette.accent }}
        >
          <Search className="h-3.5 w-3.5" />
          <span>{loading ? "…" : copy.seatingButton}</span>
        </button>
      </form>

      {matches !== null && (
        <div className="mt-4 space-y-2 text-xs">
          {matches.length === 0 ? (
            <p className="opacity-75">{copy.seatingNoMatch}</p>
          ) : (
            matches.map((m) => (
              <div
                key={`${m.name}-${m.tableLabel}`}
                className="flex items-center justify-between rounded-xl border px-4 py-2.5"
                style={{ borderColor: `${palette.accent}55` }}
              >
                <span className="font-semibold">{m.name}</span>
                <span className="font-bold" style={{ color: palette.accent }}>
                  {copy.seatingTablePrefix}: {m.tableLabel}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
