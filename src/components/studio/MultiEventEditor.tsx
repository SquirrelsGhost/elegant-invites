// Needs interactive array editing for linked sub-events (Kina, Civil, Reception)
"use client";

import { CalendarPlus, Trash2 } from "lucide-react";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { SubEventItem } from "@/types/upsell.types";

interface MultiEventEditorProps {
  items: readonly SubEventItem[];
  unlocked: boolean;
  copy: UpsellCopy;
  onChange: (next: SubEventItem[]) => void;
}

const INPUT_CLS = "w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]";

export default function MultiEventEditor({ items, unlocked, copy, onChange }: MultiEventEditorProps) {
  const addonCopy = copy.addons["multi-event"];

  function addEvent() {
    if (items.length >= 4) return;
    onChange([
      ...items,
      {
        id: `evt-${Date.now().toString(36)}`,
        label: items.length === 0 ? "Kına Night" : "Civil Ceremony",
        dateLabel: "",
        timeLabel: "",
        venueName: "",
        venueCity: "",
        venueAddress: "",
        mapsUrl: "",
        dressCode: "",
      },
    ]);
  }

  function updateItem(idx: number, patch: Partial<SubEventItem>) {
    onChange(items.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
            <CalendarPlus className="h-4 w-4 text-[var(--accent)]" /> {addonCopy.name}
          </span>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">{addonCopy.desc}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
            {unlocked ? copy.studioExtras.unlockedBadge : "+€29"}
          </span>
          {items.length < 4 && (
            <button type="button" onClick={addEvent} className="cursor-pointer rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]">
              + Add Event
            </button>
          )}
        </div>
      </div>

      {items.length > 0 && (
        <div className="mt-4 space-y-3">
          {items.map((evt, idx) => (
            <div key={evt.id} className="space-y-2 rounded-xl border border-[var(--border)] p-3">
              <div className="flex items-center justify-between gap-2">
                <input value={evt.label} onChange={(e) => updateItem(idx, { label: e.target.value })} placeholder="Event Tab Title (e.g. Kına)" className={INPUT_CLS} />
                <button type="button" onClick={() => onChange(items.filter((_, i) => i !== idx))} aria-label="Remove event" className="cursor-pointer p-1.5 text-[var(--ink-muted)] hover:text-rose-500">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input value={evt.dateLabel} onChange={(e) => updateItem(idx, { dateLabel: e.target.value })} placeholder="Date (e.g. Friday, July 9)" className={INPUT_CLS} />
                <input value={evt.timeLabel} onChange={(e) => updateItem(idx, { timeLabel: e.target.value })} placeholder="Time (e.g. 19:00)" className={INPUT_CLS} />
                <input value={evt.venueName} onChange={(e) => updateItem(idx, { venueName: e.target.value })} placeholder="Venue Name" className={INPUT_CLS} />
                <input value={evt.venueCity} onChange={(e) => updateItem(idx, { venueCity: e.target.value })} placeholder="City" className={INPUT_CLS} />
                <input value={evt.mapsUrl} onChange={(e) => updateItem(idx, { mapsUrl: e.target.value })} placeholder="Google Maps https://..." className={INPUT_CLS} />
                <input value={evt.dressCode} onChange={(e) => updateItem(idx, { dressCode: e.target.value })} placeholder="Dress Code" className={INPUT_CLS} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
