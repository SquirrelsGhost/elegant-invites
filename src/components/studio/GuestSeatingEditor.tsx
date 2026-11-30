// Needs state for guest list CSV import, copy ?g= VIP invite link, and live seating toggle
"use client";

import { useState } from "react";
import { Check, Copy, Trash2, Users } from "lucide-react";
import { SITE_ORIGIN } from "@/lib/constants";
import { sanitizeSlug } from "@/lib/inviteUtils";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { GuestListEntry } from "@/types/upsell.types";

interface GuestSeatingEditorProps {
  slug: string;
  guests: readonly GuestListEntry[];
  seatingEnabled: boolean;
  unlocked: boolean;
  copy: UpsellCopy;
  onChange: (nextGuests: GuestListEntry[], nextSeating: boolean) => void;
}

const INPUT_CLS = "w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]";

export default function GuestSeatingEditor({
  slug,
  guests,
  seatingEnabled,
  unlocked,
  copy,
  onChange,
}: GuestSeatingEditorProps) {
  const [name, setName] = useState("");
  const [tableLabel, setTableLabel] = useState("");
  const [maxGuests, setMaxGuests] = useState(2);
  const [bulkText, setBulkText] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const addonCopy = copy.addons["seating-vip"];

  function addGuest() {
    const clean = name.trim();
    if (!clean) return;
    const code = sanitizeSlug(clean).slice(0, 32) || `guest-${guests.length + 1}`;
    onChange([...guests, { code, name: clean, maxGuests, tableLabel: tableLabel.trim(), vipNote: "" }], seatingEnabled);
    setName("");
    setTableLabel("");
  }

  function importBulk() {
    const lines = bulkText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const added: GuestListEntry[] = [];
    for (const line of lines) {
      const [gName, gTable = "", gMax = "2"] = line.split(/[;,]/).map((p) => p.trim());
      if (!gName) continue;
      added.push({
        code: sanitizeSlug(gName).slice(0, 32) || `guest-${guests.length + added.length + 1}`,
        name: gName,
        tableLabel: gTable,
        maxGuests: Math.min(12, Math.max(1, Number.parseInt(gMax, 10) || 2)),
        vipNote: "",
      });
    }
    if (added.length > 0) {
      onChange([...guests, ...added], true);
      setBulkText("");
    }
  }

  async function copyVipLink(code: string) {
    const url = `${SITE_ORIGIN}/i/${slug}?g=${encodeURIComponent(code)}`;
    await navigator.clipboard?.writeText(url).catch(() => undefined);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1600);
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
          <Users className="h-4 w-4 text-[var(--accent)]" /> {addonCopy.name}
        </span>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
            {unlocked ? copy.studioExtras.unlockedBadge : "+€29"}
          </span>
          <label className="flex items-center gap-1.5 text-xs font-medium text-[var(--ink)]">
            <input type="checkbox" checked={seatingEnabled} onChange={(e) => onChange([...guests], e.target.checked)} />
            <span>Seating Finder Active</span>
          </label>
        </div>
      </div>
      <p className="mt-1 text-xs text-[var(--ink-muted)]">{addonCopy.desc}</p>

      <div className="mt-4 grid gap-2 sm:grid-cols-4">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Guest / Family Name" className={`${INPUT_CLS} sm:col-span-2`} />
        <input value={tableLabel} onChange={(e) => setTableLabel(e.target.value)} placeholder="Table (e.g. 14 · VIP)" className={INPUT_CLS} />
        <div className="flex gap-1.5">
          <input type="number" min={1} max={12} value={maxGuests} onChange={(e) => setMaxGuests(Number(e.target.value) || 2)} className={INPUT_CLS} title="Max Seats" />
          <button type="button" onClick={addGuest} className="shrink-0 cursor-pointer rounded-xl bg-[var(--ink)] px-3 py-2 text-xs font-semibold text-[var(--bg)]">Add</button>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <textarea rows={2} value={bulkText} onChange={(e) => setBulkText(e.target.value)} placeholder="Bulk CSV paste: Familie Yılmaz, Tisch 14, 4" className={INPUT_CLS} />
        <button type="button" onClick={importBulk} className="shrink-0 cursor-pointer rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]">Import CSV</button>
      </div>

      {guests.length > 0 && (
        <ul className="mt-4 max-h-56 divide-y divide-[var(--border)]/70 overflow-y-auto text-xs">
          {guests.map((g, idx) => (
            <li key={`${g.code}-${idx}`} className="flex items-center justify-between gap-2 py-2">
              <div>
                <span className="font-semibold text-[var(--ink)]">{g.name}</span>
                <span className="ml-2 text-[var(--ink-muted)]">Max {g.maxGuests}{g.tableLabel ? ` · ${g.tableLabel}` : ""}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => void copyVipLink(g.code)} className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] font-semibold">
                  {copiedCode === g.code ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                  <span>?g={g.code}</span>
                </button>
                <button type="button" onClick={() => onChange(guests.filter((_, i) => i !== idx), seatingEnabled)} aria-label="Remove guest" className="cursor-pointer p-1 text-[var(--ink-muted)] hover:text-rose-500">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
