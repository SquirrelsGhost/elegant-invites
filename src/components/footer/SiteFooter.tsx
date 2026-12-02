import Link from "next/link";
import FooterWordmark from "@/components/footer/FooterWordmark";
import PycieSignature from "@/components/footer/PycieSignature";
import TemplateOrnamentSvg from "@/components/invite/TemplateOrnamentSvg";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import { BRAND_NAME } from "@/lib/constants";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import type { ITranslation } from "@/translations/ITranslation";

interface SiteFooterProps {
  locale: Locale;
  copy: ITranslation["Footer"];
}

export default function SiteFooter({ locale, copy }: SiteFooterProps) {
  const legalUi = getLegalUiCopy(locale);
  const links = [
    { href: buildLocalizedPath("/templates", locale), label: copy.templates },
    { href: buildLocalizedPath("/blog", locale), label: "Journal" },
    { href: buildLocalizedPath("/pricing", locale), label: copy.pricing },
    { href: buildLocalizedPath("/legal", locale), label: copy.legal },
    { href: buildLocalizedPath("/privacy", locale), label: copy.privacy },
    { href: buildLocalizedPath("/terms", locale), label: copy.terms },
    { href: buildLocalizedPath("/withdrawal", locale), label: legalUi.withdrawalLinkLabel },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--surface-muted)]/55">
      <div
        aria-hidden="true"
        className="ambient-drift pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[46rem] max-w-full -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-28 pt-14 md:py-20">
        <div className="flex flex-col items-center text-center">
          <RevealOnScroll yOffset={12}>
            <TemplateOrnamentSvg style="minimal" accent="var(--accent)" className="h-8 w-24" />
          </RevealOnScroll>

          <div className="mt-5">
            <FooterWordmark name={BRAND_NAME} />
          </div>

          <RevealOnScroll delay={0.5} yOffset={14}>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[var(--ink-muted)]">{copy.tagline}</p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.65} yOffset={14}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-medium text-[var(--ink-muted)]">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="hx-link transition-colors duration-300 hover:text-[var(--ink)]">
                  {link.label}
                </Link>
              ))}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.8} yOffset={10}>
            <p className="mt-9 text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]/75">
              © {new Date().getFullYear()} {copy.copyright}
            </p>
          </RevealOnScroll>

          <PycieSignature className="mt-5" />
        </div>
      </div>
    </footer>
  );
}
