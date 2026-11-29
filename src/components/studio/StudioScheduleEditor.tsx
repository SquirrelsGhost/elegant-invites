// Needs interactive list handlers to add, edit, and remove schedule items
"use client";

import { Plus, Trash2 } from "lucide-react";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface StudioScheduleEditorProps {
  items: InvitationScheduleItem[];
  onChange: (next: InvitationScheduleItem[]) => void;
}

export default function StudioScheduleEditor({ items, onChange }: StudioScheduleEditorProps) {
  function updateItem(idx: number, field: keyof InvitationScheduleItem, value: string) {
    onChange(items.map((item, i) => (i === idx ? { ...item, [field]: value } : item)));
  }

  function addItem() {
    if (items.length >= 6) return;
    onChange([...items, { time: "20:00", title: "Dinner & Celebration", subtitle: "" }]);
  }

  function removeItem(idx: number) {
    onChange(items.filter((_, i) => i !== idx));
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          Schedule ({items.length}/6)
        </span>
        {items.length < 6 && (
          <button
            type="button"
            onClick={addItem}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <Plus className="h-3 w-3" /> Add Stop
          </button>
        )}
      </div>

      {items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-12 items-center gap-2 rounded-xl border border-[var(--border)] p-2">
          <input
            value={item.time}
            onChange={(e) => updateItem(idx, "time", e.target.value)}
            placeholder="18:00"
            className="col-span-3 rounded-lg border border-[var(--border)] bg-transparent px-2.5 py-1.5 text-xs outline-none"
          />
          <input
            value={item.title}
            onChange={(e) => updateItem(idx, "title", e.target.value)}
            placeholder="Title"
            className="col-span-4 rounded-lg border border-[var(--border)] bg-transparent px-2.5 py-1.5 text-xs outline-none"
          />
          <input
            value={item.subtitle ?? ""}
            onChange={(e) => updateItem(idx, "subtitle", e.target.value)}
            placeholder="Details (optional)"
            className="col-span-4 rounded-lg border border-[var(--border)] bg-transparent px-2.5 py-1.5 text-xs outline-none"
          />
          <button
            type="button"
            onClick={() => removeItem(idx)}
            aria-label="Remove schedule item"
            className="col-span-1 flex cursor-pointer justify-center text-[var(--ink-muted)] hover:text-rose-500"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
