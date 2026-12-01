// Needs Framer Motion layoutId transitions for the mobile floating bottom navigation bar
"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { Camera, MailCheck, Palette, Sparkles } from "lucide-react";
import type { StudioWorkspaceTab } from "@/components/studio/studioLocalPersistence";

export interface StudioBottomNavItem {
  id: StudioWorkspaceTab;
  label: string;
  shortLabel: string;
}

interface StudioBottomNavProps {
  activeTab: StudioWorkspaceTab;
  items: readonly StudioBottomNavItem[];
  onSelect: (tab: StudioWorkspaceTab) => void;
}

const TAB_ICONS: Record<StudioWorkspaceTab, ComponentType<{ className?: string }>> = {
  editor: Palette,
  rsvps: MailCheck,
  photos: Camera,
  extras: Sparkles,
};

export default function StudioBottomNav({ activeTab, items, onSelect }: StudioBottomNavProps) {
  return (
    <nav
      aria-label="Studio navigation"
      className="pointer-events-none fixed inset-x-3 bottom-3 z-40 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="pointer-events-auto mx-auto max-w-md rounded-[22px] border border-[var(--border)] bg-[var(--surface)]/92 p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.18)] ring-1 ring-[var(--accent)]/15 backdrop-blur-xl">
        <div className="grid grid-cols-4 gap-1">
          {items.map((item) => {
            const active = activeTab === item.id;
            const Icon = TAB_ICONS[item.id];
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                onClick={() => onSelect(item.id)}
                className="relative flex min-h-[54px] min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl px-1.5 py-2 transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="studio-mobile-bottom-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-2xl bg-[var(--ink)] shadow-sm"
                  />
                )}
                <Icon
                  className={`relative z-10 h-[18px] w-[18px] ${
                    active ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                  }`}
                />
                <span
                  className={`relative z-10 max-w-full truncate text-[10px] font-semibold leading-tight tracking-wide ${
                    active ? "text-[var(--bg)]" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
