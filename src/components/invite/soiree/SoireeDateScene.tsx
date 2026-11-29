import type { ReactNode } from "react";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import MemberCard from "@/components/invite/soiree/MemberCard";

interface SoireeDateSceneProps {
  eventDateIso: string;
  localeTag: string;
  timeLabel: string;
  chapter: string;
  untilLabel: string;
  host: string;
  monogram: string;
  admit: string;
  countdown: ReactNode;
}

/** The evening's date, issued like a private-club admission card. */
export default function SoireeDateScene(props: SoireeDateSceneProps) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(props.eventDateIso);
  if (!match) return null;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(props.localeTag, { ...options, timeZone: "UTC" }).format(utc);

  return (
    <section className="vc-scene sn-date">
      <InviteReveal>
        <p className="vc-chapter">{props.chapter}</p>
      </InviteReveal>

      <MemberCard
        host={props.host}
        monogram={props.monogram}
        serial={`${match[2]}${match[3]}`}
        dateLine={`${match[3]} · ${match[2]} · ${match[1]}`}
        admit={props.admit}
      />

      <InviteReveal blur>
        <p className="sn-weekday font-editorial">{format({ weekday: "long" })}</p>
        <h2 className="vc-title vc-foil font-editorial">{format({ day: "numeric", month: "long", year: "numeric" })}</h2>
      </InviteReveal>

      {props.timeLabel && (
        <InviteReveal>
          <p className="vc-eyebrow vc-eyebrow-dim mt-7">{props.timeLabel}</p>
        </InviteReveal>
      )}

      <InviteReveal className="vc-countdown">
        {props.countdown}
        <p className="vc-until font-editorial">{props.untilLabel}</p>
      </InviteReveal>
    </section>
  );
}
