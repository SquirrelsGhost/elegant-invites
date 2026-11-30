// Needs scroll position and Framer Motion layoutId for floating Fluid Island navbar transitions
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import BrandSealMark from "@/components/brand/BrandSealMark";
import HeaderAuthAction from "@/components/navigation/HeaderAuthAction";
import MobileNavCurtain from "@/components/navigation/MobileNavCurtain";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { BRAND_NAME } from "@/lib/constants";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";

interface SiteHeaderIslandProps {
  locale: Locale;
  currentPath: string;
  nav: ITranslation["Nav"];
  languageSwitcherSlot: ReactNode;
  mobileLanguageSwitcherSlot: ReactNode;
}

export default function SiteHeaderIsland({
  locale,
  currentPath,
  nav,
  languageSwitcherSlot,
  mobileLanguageSwitcherSlot,
}: SiteHeaderIslandProps) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 28;
    if (next !== scrolled) setScrolled(next);
  });

  const navItems = [
    { path: "/templates", href: buildLocalizedPath("/templates", locale), label: nav.templates },
    { path: "/pricing", href: buildLocalizedPath("/pricing", locale), label: nav.pricing },
    { path: "/studio", href: buildLocalizedPath("/studio", locale), label: nav.studio },
  ].map((item) => ({
    ...item,
    active: currentPath === item.path || currentPath.startsWith(`${item.path}/`),
  }));

  const loginHref = buildLocalizedPath("/login", locale);
  const accountHref = buildLocalizedPath("/account", locale);

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-6xl transform-gpu items-center justify-between gap-3 rounded-full border backdrop-blur-md transition-[background-color,border-color,box-shadow,padding] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? "border-[var(--border)] bg-[var(--surface)]/92 px-4 py-2 shadow-[0_18px_45px_-22px_rgba(20,16,12,0.28)] sm:px-5"
            : "border-[var(--border)]/80 bg-[var(--surface)]/86 px-4 py-2.5 shadow-[0_10px_30px_-20px_rgba(20,16,12,0.16)] sm:px-6"
        }`}
      >
        <Link href={buildLocalizedPath("/", locale)} className="brand-logo group flex items-center gap-2.5 rounded-full">
          <BrandSealMark className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="flex items-baseline gap-1.5">
            <span className="brand-word font-editorial text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
              {BRAND_NAME}
            </span>
            <span className="brand-tag hidden font-editorial text-sm italic text-[var(--accent)] sm:inline">
              Atelier
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-[var(--border)]/60 bg-[var(--surface-muted)]/45 p-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.href}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                item.active ? "text-[var(--ink)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {item.active && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full border border-[var(--accent)]/35 bg-[var(--surface)] shadow-xs"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">{languageSwitcherSlot}</div>
          <AnimatedThemeToggler className="h-9 w-9 border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]" />
          <HeaderAuthAction
            loginHref={loginHref}
            accountHref={accountHref}
            loginLabel={nav.login}
            accountLabel={nav.account}
            variant="desktop"
          />
          <MobileNavCurtain
            items={navItems}
            loginHref={loginHref}
            accountHref={accountHref}
            loginLabel={nav.login}
            accountLabel={nav.account}
            languageSwitcherSlot={mobileLanguageSwitcherSlot}
          />
        </div>
      </div>
    </header>
  );
}
