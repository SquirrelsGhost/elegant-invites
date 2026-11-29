import SkyPhaseMedallion from "@/components/invite/desert/SkyPhaseMedallion";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import type { InvitationScheduleItem } from "@/types/invite.types";

interface DesertTimelineProps {
  chapter: string;
  title: string;
  schedule: readonly InvitationScheduleItem[];
}

/** The evening told by the sky: every moment carries a small window showing how far the night has come. */
export default function DesertTimeline({ chapter, title, schedule }: DesertTimelineProps) {
  if (schedule.length === 0) return null;
  const last = Math.max(1, schedule.length - 1);

  return (
    <section className="vc-scene">
      <InviteReveal>
        <p className="vc-chapter">{chapter}</p>
        <h2 className="vc-title font-editorial">{title}</h2>
      </InviteReveal>

      <ol className="dp-timeline" data-row={schedule.length <= 4}>
        {schedule.map((item, idx) => (
          <li key={`${item.time}-${idx}`} className="dp-moment">
            <InviteReveal blur delay={idx * 0.12} className="dp-moment-inner">
              <SkyPhaseMedallion phase={idx / last} />
              <span className="dp-moment-time vc-foil font-editorial">{item.time}</span>
              <span className="dp-moment-title font-editorial">{item.title}</span>
              {item.subtitle && <span className="dp-moment-sub">{item.subtitle}</span>}
            </InviteReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
