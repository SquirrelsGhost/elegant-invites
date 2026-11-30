// Needs dropdown open/close state, click-outside & Escape listeners for 12-language selection
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe } from "lucide-react";
import { LOCALE_META, SEO_LANGS, buildLocalizedPath, isIndexedSeoLang, type Locale } from "@/lib/seoLocales";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  currentPath: string;
  variant?: "dropdown" | "grid";
}

export default function LanguageSwitcher({
  currentLocale,
  currentPath,
  variant = "dropdown",
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || variant !== "dropdown") return;
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, variant]);

  if (variant === "grid") {
    return (
      <nav
        aria-label="Language switcher"
        className="grid w-full max-w-sm grid-cols-3 gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-2"
      >
        {SEO_LANGS.map((lang) => {
          const upper = lang.toUpperCase() as Locale;
          const active = upper === currentLocale;
          const indexed = isIndexedSeoLang(lang);
          return (
            <Link
              key={lang}
              href={buildLocalizedPath(currentPath, upper)}
              rel={indexed ? undefined : "nofollow"}
              prefetch={indexed ? undefined : false}
              className={cn(
                "flex items-center justify-between rounded-xl px-2.5 py-1.5 text-[11px] font-medium transition-colors",
                active
                  ? "bg-[var(--ink)] text-[var(--bg)] shadow-xs"
                  : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]",
              )}
            >
              <span className="truncate">{LOCALE_META[upper].nativeName}</span>
              <span className="ms-1 text-[9px] font-bold opacity-70">{upper}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Language switcher"
        className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
      >
        <Globe className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.7} />
        <span>{currentLocale}</span>
        <ChevronDown className={cn("h-3 w-3 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open && (
        <nav
          aria-label="Language switcher"
          className="absolute end-0 top-full z-50 mt-2 grid w-64 grid-cols-2 gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[0_24px_60px_-20px_rgba(20,16,12,0.38)] backdrop-blur-xl"
        >
          {SEO_LANGS.map((lang) => {
            const upper = lang.toUpperCase() as Locale;
            const active = upper === currentLocale;
            const indexed = isIndexedSeoLang(lang);
            return (
              <Link
                key={lang}
                href={buildLocalizedPath(currentPath, upper)}
                rel={indexed ? undefined : "nofollow"}
                prefetch={indexed ? undefined : false}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs transition-colors",
                  active
                    ? "bg-[var(--ink)] font-semibold text-[var(--bg)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]",
                )}
              >
                <span className="truncate">{LOCALE_META[upper].nativeName}</span>
                <span className="ms-1 text-[10px] font-semibold opacity-65">{upper}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
