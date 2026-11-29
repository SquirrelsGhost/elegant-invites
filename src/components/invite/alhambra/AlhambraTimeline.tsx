import HangingLantern from "@/components/invite/alhambra/HangingLantern";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface AlhambraTimelineProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

/** The evening as a chain of lanterns: each one is kindled as its moment scrolls into view. */
export default function AlhambraTimeline({ chapter, title, schedule }: AlhambraTimelineProps) {
  if (schedule.length === 0) return null;

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <h2 className="vc-title font-editorial">{title}</h2>
      </InviteReveal>

      <ol className="as-timeline">
        {schedule.map((item, idx) => (
          <li key={`${item.time}-${idx}`} className="as-moment">
            <InviteReveal blur className="as-moment-inner">
              <HangingLantern className="as-lantern-mark" lit="view" delay={0.35} />
              <span className="as-moment-time vc-foil font-editorial">{item.time}</span>
              <span className="as-moment-title font-editorial">{item.title}</span>
              {item.subtitle && <span className="as-moment-sub">{item.subtitle}</span>}
            </InviteReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
