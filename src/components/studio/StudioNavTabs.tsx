// Needs Framer Motion layoutId transitions for the desktop segmented Studio tab pill
"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { Camera, MailCheck, Palette, Sparkles } from "lucide-react";
import type { StudioWorkspaceTab } from "@/components/studio/studioLocalPersistence";

export interface StudioNavTabItem {
  id: StudioWorkspaceTab;
  label: string;
}

interface StudioNavTabsProps {
  activeTab: StudioWorkspaceTab;
  items: readonly StudioNavTabItem[];
  onSelect: (tab: StudioWorkspaceTab) => void;
}

const TAB_ICONS: Record<StudioWorkspaceTab, ComponentType<{ className?: string }>> = {
  editor: Palette,
  rsvps: MailCheck,
  photos: Camera,
  extras: Sparkles,
};

export default function StudioNavTabs({ activeTab, items, onSelect }: StudioNavTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Studio sections"
      className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/80 p-1 shadow-xs backdrop-blur-md md:inline-flex"
    >
      {items.map((item) => {
        const active = activeTab === item.id;
        const Icon = TAB_ICONS[item.id];
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(item.id)}
            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              active ? "text-[var(--bg)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId="studio-desktop-tab-pill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full bg-[var(--ink)] shadow-sm"
              />
            )}
            <Icon className={`relative z-10 h-3.5 w-3.5 ${active ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"}`} />
            <span className="relative z-10 whitespace-nowrap">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
