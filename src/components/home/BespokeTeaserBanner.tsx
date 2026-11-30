import Link from "next/link";
import { ArrowRight, Crown } from "lucide-react";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getUpsellCopy } from "@/translations/upsellCopy";

interface BespokeTeaserBannerProps {
  locale: Locale;
}

export default function BespokeTeaserBanner({ locale }: BespokeTeaserBannerProps) {
  const copy = getUpsellCopy(locale).bespoke;
  const href = `${buildLocalizedPath("/pricing", locale)}#bespoke-request`;

  return (
    <section className="mx-auto max-w-6xl px-5 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[2rem] border border-[var(--accent)]/35 bg-[var(--surface)] p-7 sm:p-10">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            <Crown className="h-3.5 w-3.5" /> {copy.eyebrow}
          </p>
          <h2 className="font-editorial mt-2 text-2xl font-semibold text-[var(--ink)] sm:text-3xl">{copy.title}</h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">{copy.subtitle}</p>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--bg)] transition-opacity hover:opacity-90"
        >
          <span>{copy.packages["bespoke-design"].ctaQuote}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
