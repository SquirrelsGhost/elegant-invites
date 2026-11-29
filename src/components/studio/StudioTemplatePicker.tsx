// Needs click selection and Framer Motion tap feedback to switch suite palettes in Studio
"use client";

import { motion } from "framer-motion";
import { TEMPLATES_CATALOG } from "@/data/templatesCatalog";

interface StudioTemplatePickerProps {
  selectedSlug: string;
  onSelect: (slug: string) => void;
}

export default function StudioTemplatePicker({ selectedSlug, onSelect }: StudioTemplatePickerProps) {
  return (
    <div>
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
        Design Suite
      </p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {TEMPLATES_CATALOG.map((tpl) => {
          const active = tpl.slug === selectedSlug;
          return (
            <motion.button
              key={tpl.slug}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(tpl.slug)}
              className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                active
                  ? "border-[var(--accent)] shadow-[0_0_0_2px_rgba(169,129,67,0.28)]"
                  : "border-[var(--border)] hover:border-[var(--accent)]/60"
              }`}
              style={{ backgroundColor: tpl.palette.surface, color: tpl.palette.ink }}
            >
              <div className="flex items-center justify-between gap-1">
                <div className="flex -space-x-1">
                  {[tpl.palette.accent, tpl.waxColor, tpl.envelopeBg].map((hex, i) => (
                    <span
                      key={`${hex}-${i}`}
                      className="h-3 w-3 rounded-full border border-white/40"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <span className="text-[9px] font-semibold uppercase tracking-wider opacity-70">{tpl.category}</span>
              </div>
              <p className="font-editorial mt-2 truncate text-sm font-semibold">{tpl.name}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
