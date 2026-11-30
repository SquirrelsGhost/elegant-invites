// Needs interactive category filter state and Framer Motion layoutId transitions on catalog view
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TemplateCardItem from "@/components/home/TemplateCardItem";
import type { Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";
import type { EventCategory, InvitationTemplate } from "@/types/invite.types";

interface TemplateCatalogGridProps {
  locale: Locale;
  items: readonly InvitationTemplate[];
  copy: ITranslation["Showcase"];
  showFilters?: boolean;
}

const FILTER_KEYS: readonly ("all" | EventCategory)[] = ["all", "wedding", "engagement", "sunnet", "kina", "vip-soiree"];

export default function TemplateCatalogGrid({ locale, items, copy, showFilters = false }: TemplateCatalogGridProps) {
  const [category, setCategory] = useState<"all" | EventCategory>("all");
  const filtered = category === "all" ? items : items.filter((tpl) => tpl.category === category);

  return (
    <div className="mt-10 space-y-10">
      {showFilters && (
        <div className="flex flex-wrap gap-2">
          {FILTER_KEYS.map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`relative cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--border)] bg-[var(--surface)]/85 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[var(--ink)]"
                  />
                )}
                <span className="relative z-10">{copy.categories[key]}</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.div layout={showFilters} className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((tpl, idx) => (
            <TemplateCardItem key={tpl.slug} tpl={tpl} locale={locale} copy={copy} index={idx} layoutEnabled={showFilters} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
