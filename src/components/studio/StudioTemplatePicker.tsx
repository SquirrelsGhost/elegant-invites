// Needs category filter state and Framer Motion tap feedback to pick from 17 design suites cleanly
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";
import type { Locale } from "@/lib/localeCatalog";
import { TRANSLATIONS } from "@/translations/Translations";
import type { EventCategory } from "@/types/invite.types";

interface StudioTemplatePickerProps {
  selectedSlug: string;
  locale: Locale;
  title: string;
  onSelect: (slug: string) => void;
}

const CATEGORIES: readonly ("all" | EventCategory)[] = [
  "all",
  "wedding",
  "engagement",
  "sunnet",
  "kina",
  "vip-soiree",
];

export default function StudioTemplatePicker({ selectedSlug, locale, title, onSelect }: StudioTemplatePickerProps) {
  const [category, setCategory] = useState<"all" | EventCategory>("all");
  const catLabels = TRANSLATIONS[locale]?.Showcase.categories ?? TRANSLATIONS.EN.Showcase.categories;
  const items = category === "all" ? TEMPLATES_CATALOG : TEMPLATES_CATALOG.filter((t) => t.category === category);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">{title}</p>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {catLabels[cat]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {items.map((tpl) => {
          const active = tpl.slug === selectedSlug;
          return (
            <motion.button
              key={tpl.slug}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(tpl.slug)}
              className={`relative cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                active
                  ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/40"
                  : "border-[var(--border)] hover:border-[var(--accent)]/60"
              }`}
              style={{ backgroundColor: tpl.palette.surface, color: tpl.palette.ink }}
            >
              <div className="flex items-center justify-between gap-1">
                <div className="flex -space-x-1">
                  {[tpl.palette.accent, tpl.waxColor, tpl.envelopeBg].map((hex, i) => (
                    <span
                      key={`${hex}-${i}`}
                      className="h-3.5 w-3.5 rounded-full border border-white/40"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                {active ? (
                  <span
                    className="flex h-4 w-4 items-center justify-center rounded-full"
                    style={{ backgroundColor: tpl.palette.accent, color: "#ffffff" }}
                  >
                    <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                  </span>
                ) : (
                  <span className="text-[9px] font-semibold uppercase tracking-wider opacity-70">
                    {catLabels[tpl.category]}
                  </span>
                )}
              </div>
              <p className="font-editorial mt-2 truncate text-base font-semibold">{tpl.name}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
