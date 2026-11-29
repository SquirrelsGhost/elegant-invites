import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface VelvetRsvpFinaleProps {
  chapter: string;
  lead: string;
  form: ReactNode;
  craftedLabel: string | null;
  replayLabel: string;
  onReplay: () => void;
  paperVars?: CSSProperties;
}

const PAPER_VARS = {
  "--inv-surface": "#FAF6EE",
  "--inv-ink": "#1E1915",
  "--inv-accent": "#A37F3E",
  "--inv-on-accent": "#FFFFFF",
} as CSSProperties;

/** Final act: an ivory sheet slides over the velvet and carries the RSVP. */
export default function VelvetRsvpFinale({ chapter, lead, form, craftedLabel, replayLabel, onReplay, paperVars = PAPER_VARS }: VelvetRsvpFinaleProps) {
  return (
    <section className="inv-root vc-finale" style={paperVars}>
      <div className="vc-finale-inner">
        <InviteReveal>
          <p className="vc-chapter">{chapter}</p>
          <p className="vc-finale-title font-editorial">{lead}</p>
        </InviteReveal>
        <div className="vc-finale-form">{form}</div>

        <div className="mt-14 flex flex-col items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em]">
          <button type="button" onClick={onReplay} className="inline-flex cursor-pointer items-center gap-1.5 uppercase opacity-60 transition-opacity hover:opacity-100">
            <RotateCcw className="h-3 w-3" />
            {replayLabel}
          </button>
          {craftedLabel && (
            <Link href="/?ref=invite" className="font-medium opacity-50 transition-opacity hover:opacity-100">
              {craftedLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
