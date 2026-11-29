import type { ReactNode } from "react";
import AtelierSectionHead from "@/components/invite/atelier/AtelierSectionHead";
import RollingNumber from "@/components/invite/atelier/RollingNumber";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface AtelierDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

/** The date as three oversized numerals in a ruled grid; each digit rolls into place. */
export default function AtelierDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: AtelierDateSceneProps) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const part = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(localeTag, { ...options, timeZone: "UTC" }).format(utc);
  const cells = [
    { value: match[3], label: part({ weekday: "long" }) },
    { value: match[2], label: part({ month: "long" }) },
    { value: match[1].slice(2), label: match[1] },
  ];

  return (
    <section className="am-section">
      <AtelierSectionHead index="01" label={chapter} />

      <div className="am-date">
        {cells.map((cell, i) => (
          <div key={cell.label} className="am-date-cell">
            <RollingNumber value={cell.value} delay={i * 0.18} />
            <span className="am-label">{cell.label}</span>
          </div>
        ))}
      </div>

      <div className="am-split">
        {timeLabel && (
          <InviteReveal>
            <p className="am-label">{timeLabel}</p>
          </InviteReveal>
        )}
        <InviteReveal className="am-countdown">
          {countdown}
          <p className="am-label am-dim mt-4">{untilLabel}</p>
        </InviteReveal>
      </div>
    </section>
  );
}
