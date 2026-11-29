import SparkGlyph from "@/components/home/SparkGlyph";
import VelocityMarquee from "@/components/motion/VelocityMarquee";

interface HeroTrustMarqueeProps {
  className?: string;
}

const PLACES = ["Lake Como", "Istanbul", "Dubai", "Zürich", "Lake Como", "Istanbul", "Dubai", "Zürich"] as const;

const PROMISES = [
  "WAX SEAL REVEAL",
  "LIVE RSVP",
  "QR PHOTO WALL",
  "WHITE-LABEL ATELIER",
  "WAX SEAL REVEAL",
  "LIVE RSVP",
  "QR PHOTO WALL",
  "WHITE-LABEL ATELIER",
] as const;

export default function HeroTrustMarquee({ className = "" }: HeroTrustMarqueeProps) {
  return (
    <div aria-hidden="true" className={`relative border-y border-[var(--border)]/75 bg-[var(--surface)]/55 ${className}`}>
      <VelocityMarquee speed={-1.5} className="hx-edge-fade py-5 sm:py-7">
        {PLACES.map((place, i) => (
          <span key={`${place}-${i}`} className="inline-flex items-center">
            <span
              className={`font-editorial whitespace-nowrap px-6 text-5xl font-medium italic leading-none sm:px-9 sm:text-7xl ${
                i % 2 === 0 ? "text-[var(--ink)]" : "hx-outline-text"
              }`}
            >
              {place}
            </span>
            <SparkGlyph spin className="h-5 w-5 text-[var(--accent)] sm:h-7 sm:w-7" />
          </span>
        ))}
      </VelocityMarquee>

      <VelocityMarquee speed={1.1} className="hx-edge-fade border-t border-[var(--border)]/60 py-3">
        {PROMISES.map((promise, i) => (
          <span key={`${promise}-${i}`} className="inline-flex items-center gap-8 pr-8">
            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--ink-muted)]">
              {promise}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent)]/75" />
          </span>
        ))}
      </VelocityMarquee>
    </div>
  );
}
