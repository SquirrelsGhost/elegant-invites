// Needs interactive inputs for optional advanced fields inside the collapsible Studio panel
"use client";

import StudioScheduleEditor from "@/components/studio/StudioScheduleEditor";
import LuxurySelect from "@/components/ui/LuxurySelect";
import type { StudioDraftState } from "@/components/studio/studioDraftHelper";
import type { StudioFormCopy } from "@/components/studio/studioFormCopy";
import { sanitizeSlug } from "@/lib/inviteUtils";
import type { EnvelopeStyle } from "@/types/invite.types";

interface StudioMoreOptionsPanelProps {
  draft: StudioDraftState;
  formCopy: StudioFormCopy;
  onUpdate: (patch: Partial<StudioDraftState>) => void;
  onManualSlug: () => void;
  onManualMono: () => void;
}

const INPUT_CLS = "w-full rounded-xl border border-[var(--border)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]";
const LABEL_CLS = "mb-1.5 block text-xs font-semibold text-[var(--ink-muted)]";

export default function StudioMoreOptionsPanel({
  draft,
  formCopy,
  onUpdate,
  onManualSlug,
  onManualMono,
}: StudioMoreOptionsPanelProps) {
  return (
    <div className="mt-4 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL_CLS}>{formCopy.monogramLabel}</label>
          <input value={draft.monogram} maxLength={16} onChange={(e) => { onManualMono(); onUpdate({ monogram: e.target.value }); }} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.slugLabel} (/i/{draft.slug || "your-names"})</label>
          <input value={draft.slug} onChange={(e) => { onManualSlug(); onUpdate({ slug: sanitizeSlug(e.target.value) }); }} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.displayDateLabel}</label>
          <input value={draft.dateLabel} onChange={(e) => onUpdate({ dateLabel: e.target.value })} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.displayTimeLabel}</label>
          <input value={draft.timeLabel} onChange={(e) => onUpdate({ timeLabel: e.target.value })} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.addressLabel}</label>
          <input value={draft.venueAddress} onChange={(e) => onUpdate({ venueAddress: e.target.value })} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.mapsLabel}</label>
          <input value={draft.mapsUrl} onChange={(e) => onUpdate({ mapsUrl: e.target.value })} placeholder="https://maps.google.com/..." className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.dressCodeLabel}</label>
          <input value={draft.dressCode} onChange={(e) => onUpdate({ dressCode: e.target.value })} className={INPUT_CLS} />
        </div>
        <div>
          <label className={LABEL_CLS}>{formCopy.envelopeStyleLabel}</label>
          <LuxurySelect
            value={draft.envelopeStyle}
            ariaLabel={formCopy.envelopeStyleLabel}
            options={[
              { value: "wax-seal", label: formCopy.envelopeOptions.wax },
              { value: "ribbon", label: formCopy.envelopeOptions.ribbon },
              { value: "minimal", label: formCopy.envelopeOptions.minimal },
            ]}
            onChange={(v) => onUpdate({ envelopeStyle: v as EnvelopeStyle })}
          />
        </div>
      </div>
      <div>
        <label className={LABEL_CLS}>{formCopy.guestNoteLabel}</label>
        <textarea rows={2} value={draft.hostNote} onChange={(e) => onUpdate({ hostNote: e.target.value })} className={INPUT_CLS} />
      </div>
      <StudioScheduleEditor items={draft.schedule} onChange={(s) => onUpdate({ schedule: s })} />
    </div>
  );
}
