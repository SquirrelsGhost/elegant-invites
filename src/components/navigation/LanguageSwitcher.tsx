import Link from "next/link";
import { SEO_LANGS, buildLocalizedPath, isIndexedSeoLang, type Locale } from "@/lib/seoLocales";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  currentPath: string;
}

export default function LanguageSwitcher({ currentLocale, currentPath }: LanguageSwitcherProps) {
  return (
    <nav
      aria-label="Language switcher"
      className="flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 p-0.5"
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
              "rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-all duration-300",
              active
                ? "bg-[var(--ink)] text-[var(--bg)] shadow-xs"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]",
            )}
          >
            {upper}
          </Link>
        );
      })}
    </nav>
  );
}
