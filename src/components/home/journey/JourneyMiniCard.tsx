import SuiteFaceArt from "@/components/home/themes/SuiteFaceArt";
import SuiteNames from "@/components/home/themes/SuiteNames";
import { getSuiteFace } from "@/components/home/themes/suiteFaces";
import TemplateOrnamentSvg from "@/components/invite/TemplateOrnamentSvg";
import type { InvitationTemplate } from "@/types/invite.types";

interface JourneyMiniCardProps {
  tpl: InvitationTemplate;
}

/** A miniature printed invitation used as a prop inside the journey scenes. */
export default function JourneyMiniCard({ tpl }: JourneyMiniCardProps) {
  const face = getSuiteFace(tpl.slug);
  const accent = face?.accent ?? tpl.palette.accent;

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border p-2 text-center shadow-[0_18px_30px_-16px_rgba(0,0,0,0.7)]"
      style={{
        backgroundColor: tpl.palette.surface,
        color: face?.ink ?? tpl.palette.ink,
        borderColor: face?.frame ?? tpl.palette.border,
      }}
    >
      {face ? (
        <SuiteFaceArt kind={face.kind} />
      ) : (
        <TemplateOrnamentSvg style={tpl.ornament} accent={accent} className="h-4 w-10" />
      )}
      <span className="relative mt-1 text-[6px] font-semibold uppercase tracking-[0.24em]" style={{ color: accent }}>
        {tpl.preview.monogram}
      </span>
      <span className={`font-editorial relative mt-1 text-[13px] leading-[1.1] ${face ? "font-medium" : "font-semibold"}`}>
        <SuiteNames
          hostsLine={tpl.preview.hostsLine}
          stacked={face !== null}
          nameClassName={face ? `hx-foil-text ${face.nameClass}` : ""}
          ampColor={accent}
        />
      </span>
      <span className="relative mt-1.5 h-px w-6" style={{ backgroundColor: accent }} />
    </div>
  );
}
