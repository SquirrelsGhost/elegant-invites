import HowItWorksJourney from "@/components/home/journey/HowItWorksJourney";
import SectionHeading from "@/components/home/SectionHeading";
import type { ITranslation } from "@/translations/ITranslation";

interface HowItWorksSectionProps {
  copy: ITranslation["HowItWorks"];
}

export default function HowItWorksSection({ copy }: HowItWorksSectionProps) {
  return (
    <section className="hx-journey relative border-y border-[var(--border)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--accent)]/45 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-5 pb-10 pt-24 sm:pt-32 md:pb-20">
        <div className="relative z-20">
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        </div>
        <HowItWorksJourney steps={copy.steps} />
      </div>
    </section>
  );
}
