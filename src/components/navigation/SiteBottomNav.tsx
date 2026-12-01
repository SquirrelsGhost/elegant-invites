// Needs Framer Motion layoutId transitions for the global mobile floating bottom navigation bar
"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Crown, Home, LayoutGrid, Sparkles } from "lucide-react";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";

type NavKey = "home" | "templates" | "pricing" | "studio";

interface SiteBottomNavProps {
  locale: Locale;
  currentPath: string;
  nav: ITranslation["Nav"];
}

const HOME_LABELS: Record<Locale, string> = {
  EN: "Home",
  DE: "Start",
  TR: "Ana Sayfa",
  AR: "الرئيسية",
  FR: "Accueil",
  ES: "Inicio",
  IT: "Home",
  NL: "Home",
  RU: "Главная",
  PL: "Start",
  PT: "Início",
  SQ: "Kryefaqja",
};

const NAV_ICONS: Record<NavKey, ComponentType<{ className?: string }>> = {
  home: Home,
  templates: LayoutGrid,
  pricing: Crown,
  studio: Sparkles,
};

export default function SiteBottomNav({ locale, currentPath, nav }: SiteBottomNavProps) {
  const items: readonly { id: NavKey; href: string; label: string; active: boolean }[] = [
    {
      id: "home",
      href: buildLocalizedPath("/", locale),
      label: HOME_LABELS[locale] ?? "Home",
      active: currentPath === "/",
    },
    {
      id: "templates",
      href: buildLocalizedPath("/templates", locale),
      label: nav.templates,
      active: currentPath === "/templates" || currentPath.startsWith("/templates/"),
    },
    {
      id: "pricing",
      href: buildLocalizedPath("/pricing", locale),
      label: nav.pricing,
      active: currentPath === "/pricing" || currentPath.startsWith("/pricing/"),
    },
    {
      id: "studio",
      href: buildLocalizedPath("/studio", locale),
      label: nav.studio,
      active: currentPath === "/studio" || currentPath.startsWith("/studio/"),
    },
  ];

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="pointer-events-none fixed inset-x-3 bottom-3 z-40 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="pointer-events-auto mx-auto max-w-md rounded-[22px] border border-[var(--border)] bg-[var(--surface)]/92 p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.18)] ring-1 ring-[var(--accent)]/15 backdrop-blur-xl">
        <div className="grid grid-cols-4 gap-1">
          {items.map((item) => {
            const Icon = NAV_ICONS[item.id];
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className="relative flex min-h-[54px] min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1.5 py-2 transition-colors"
              >
                {item.active && (
                  <motion.span
                    layoutId="site-mobile-bottom-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-2xl bg-[var(--ink)] shadow-sm"
                  />
                )}
                <Icon
                  className={`relative z-10 h-[18px] w-[18px] ${
                    item.active ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                  }`}
                />
                <span
                  className={`relative z-10 max-w-full truncate text-[10px] font-semibold leading-tight tracking-wide ${
                    item.active ? "text-[var(--bg)]" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
