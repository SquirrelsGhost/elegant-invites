import RevealOnScroll from "@/components/motion/RevealOnScroll";
import SectionEyebrow from "@/components/motion/SectionEyebrow";
import SplitRevealText from "@/components/motion/SplitRevealText";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
}

export default function SectionHeading({ eyebrow, title, subtitle, align = "start" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "text-center" : ""}>
      <SectionEyebrow text={eyebrow} />
      <h2 className="font-editorial mt-3 text-4xl font-semibold leading-[1.06] text-[var(--ink)] sm:text-5xl lg:text-[3.4rem]">
        <SplitRevealText text={title} delay={0.1} />
      </h2>
      {subtitle && (
        <RevealOnScroll delay={0.3} yOffset={16}>
          <p
            className={`mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base ${
              centered ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </p>
        </RevealOnScroll>
      )}
    </div>
  );
}
