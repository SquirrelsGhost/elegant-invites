import type { ReactNode } from "react";
import FlipTile from "@/components/invite/opaline/FlipTile";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface OpalineDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  countdown: ReactNode;
}

/** The date as three glass tiles (day, month, year), with the weekday spelled out above and the countdown in a glass capsule below. */
export default function OpalineDateScene({ eventDateIso, localeTag, timeLabel, chapter, untilLabel, countdown }: OpalineDateSceneProps) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(localeTag, { ...options, timeZone: "UTC" }).format(utc);
  const tiles = [
    { value: match[3], label: format({ weekday: "short" }) },
    { value: match[2], label: format({ month: "short" }) },
    { value: match[1].slice(2), label: match[1] },
  ];

  return (
    <section className="vc-scene oa-date-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <p className="oa-date-long">{format({ weekday: "long", day: "numeric", month: "long" })}</p>
      </InviteReveal>

      <div className="oa-tiles" role="img" aria-label={format({ dateStyle: "long" })}>
        {tiles.map((tile, i) => (
          <FlipTile key={i} value={tile.value} label={tile.label} index={i} />
        ))}
      </div>

      {timeLabel && (
        <InviteReveal>
          <p className="oa-pill oa-pill-time">{timeLabel}</p>
        </InviteReveal>
      )}

      <InviteReveal className="vc-countdown oa-capsule">
        {countdown}
        <p className="vc-until">{untilLabel}</p>
      </InviteReveal>
    </section>
  );
}
