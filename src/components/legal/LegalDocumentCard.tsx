import Link from "next/link";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getLegalUiCopy, type LegalSection } from "@/translations/legalDocsCopy";

interface LegalDocumentCardProps {
  title: string;
  updatedLabel: string;
  sections: readonly LegalSection[];
  locale: Locale;
  activePath: "/legal" | "/privacy" | "/terms" | "/withdrawal";
}

export default function LegalDocumentCard({
  title,
  updatedLabel,
  sections,
  locale,
  activePath,
}: LegalDocumentCardProps) {
  const ui = getLegalUiCopy(locale);
  const navItems = [
    { path: "/legal" as const, label: ui.legalNavLabel },
    { path: "/privacy" as const, label: ui.privacyNavLabel },
    { path: "/terms" as const, label: ui.termsNavLabel },
    { path: "/withdrawal" as const, label: ui.withdrawalNavLabel },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
          {updatedLabel}
        </p>
        <h1 className="font-editorial mt-2 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
          {title}
        </h1>
        <nav aria-label="Legal navigation" className="mt-6 flex flex-wrap gap-2">
          {navItems.map((item) => {
            const isActive = item.path === activePath;
            return (
              <Link
                key={item.path}
                href={buildLocalizedPath(item.path, locale)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <div className="space-y-4">
        {sections.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm leading-relaxed text-[var(--ink-muted)] sm:p-8"
          >
            <h2 className="font-editorial border-l-[3px] border-[var(--accent)] pl-3 text-xl font-semibold text-[var(--ink)] sm:text-2xl">
              {section.heading}
            </h2>
            {section.paragraphs.length > 0 && (
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}
            {section.items && section.items.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                {section.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
            {section.after && section.after.length > 0 && (
              <div className="mt-3 space-y-3">
                {section.after.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
