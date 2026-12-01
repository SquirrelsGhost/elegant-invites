import HeroAuroraCanvas from "@/components/home/HeroAuroraCanvas";
import HeroEditorialColumn from "@/components/home/HeroEditorialColumn";
import HeroInteractiveDeck from "@/components/home/HeroInteractiveDeck";
import HeroScrollCue from "@/components/home/HeroScrollCue";
import HeroSealHalo from "@/components/home/HeroSealHalo";
import HeroTrustMarquee from "@/components/home/HeroTrustMarquee";
import type { Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";

interface HeroSectionProps {
  locale: Locale;
  copy: ITranslation["Hero"];
  previewCta: string;
  customizeCta: string;
}

export default function HeroSection({ locale, copy, previewCta, customizeCta }: HeroSectionProps) {
  return (
    <section className="relative">
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="ambient-drift pointer-events-none absolute -top-28 right-0 h-[34rem] w-[34rem] rounded-full opacity-22 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, color-mix(in srgb, var(--accent) 30%, transparent) 38%, transparent 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="ambient-drift pointer-events-none absolute bottom-12 -left-24 h-96 w-96 rounded-full opacity-15 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, var(--accent-soft) 0%, color-mix(in srgb, var(--accent-soft) 30%, transparent) 38%, transparent 72%)",
            animationDelay: "-7s",
          }}
        />
        <HeroAuroraCanvas />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-8 sm:px-5 lg:grid-cols-12 lg:gap-14 lg:pb-32 lg:pt-24">
          <HeroEditorialColumn locale={locale} copy={copy} />

          <div className="relative min-w-0 lg:col-span-5">
            <HeroSealHalo className="hx-fade-in absolute left-1/2 top-1/2 h-[135%] w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-40" />
            <HeroInteractiveDeck locale={locale} previewCta={previewCta} customizeCta={customizeCta} />
          </div>

          <HeroScrollCue className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:flex" />
        </div>
      </div>

      <HeroTrustMarquee />
    </section>
  );
}
