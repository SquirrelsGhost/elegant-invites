// Needs step navigation, motion pill transitions, and template-switch state for the 3-step Studio wizard
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import StudioBasicsStep from "@/components/studio/StudioBasicsStep";
import StudioPublishStep from "@/components/studio/StudioPublishStep";
import StudioTemplatePicker from "@/components/studio/StudioTemplatePicker";
import { buildDraftFromTemplate, type StudioDraftState } from "@/components/studio/studioDraftHelper";
import { getStudioFormCopy } from "@/components/studio/studioFormCopy";
import type { StudioEditorStep } from "@/components/studio/studioLocalPersistence";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import type { EventPassOrder } from "@/types/billing.types";
import type { PricingTierId } from "@/types/invite.types";

interface StudioEditorFormProps {
  draft: StudioDraftState;
  locale: Locale;
  step: StudioEditorStep;
  hasUserEdits: boolean;
  activePassTier: PricingTierId | null;
  availablePasses: readonly EventPassOrder[];
  isAdminOrDev: boolean;
  canPublish: boolean;
  canWhiteLabel: boolean;
  saving: boolean;
  statusMsg: string | null;
  copy: ITranslation["Studio"];
  onStepChange: (next: StudioEditorStep) => void;
  onChange: (next: StudioDraftState) => void;
  onSave: (publish: boolean) => void;
  onSaveBeforeCheckout: () => Promise<string | null>;
  onDelete: () => Promise<void>;
}

export default function StudioEditorForm(props: StudioEditorFormProps) {
  const { draft, locale, step, hasUserEdits, onStepChange, onChange } = props;
  const formCopy = getStudioFormCopy(locale);

  function handleTemplateSelect(slug: string) {
    if (!draft.id && !hasUserEdits) {
      onChange(buildDraftFromTemplate(slug, draft.locale));
      return;
    }
    onChange({ ...draft, templateSlug: slug });
  }

  function handleBasicsUpdate(patch: Partial<StudioDraftState>) {
    onChange({ ...draft, ...patch });
  }

  return (
    <div className="space-y-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/70 p-1">
          {([1, 2, 3] as const).map((idx) => {
            const active = step === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onStepChange(idx)}
                className={`relative cursor-pointer rounded-xl px-2 py-2 text-center text-xs font-semibold transition-colors ${
                  active ? "text-[var(--bg)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="studio-editor-step-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-[var(--ink)] shadow-xs"
                  />
                )}
                <span className="relative z-10">{formCopy.steps[idx - 1]}</span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[var(--ink-muted)]">{formCopy.stepSubtitles[step - 1]}</p>
      </div>

      {step === 1 && (
        <StudioTemplatePicker
          selectedSlug={draft.templateSlug}
          locale={locale}
          title={formCopy.designSuiteTitle}
          onSelect={handleTemplateSelect}
        />
      )}

      {step === 2 && <StudioBasicsStep draft={draft} formCopy={formCopy} onUpdate={handleBasicsUpdate} />}

      {step === 3 && (
        <StudioPublishStep
          draft={draft}
          locale={locale}
          activePassTier={props.activePassTier}
          availablePasses={props.availablePasses}
          isAdminOrDev={props.isAdminOrDev}
          canPublish={props.canPublish}
          canWhiteLabel={props.canWhiteLabel}
          saving={props.saving}
          statusMsg={props.statusMsg}
          copy={props.copy}
          formCopy={formCopy}
          onUpdate={(patch) => onChange({ ...draft, ...patch })}
          onSave={props.onSave}
          onSaveBeforeCheckout={props.onSaveBeforeCheckout}
          onDelete={props.onDelete}
        />
      )}

      <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => onStepChange(step === 3 ? 2 : 1)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{formCopy.backLabel}</span>
          </button>
        ) : (
          <span />
        )}
        {step < 3 && (
          <button
            type="button"
            onClick={() => onStepChange(step === 1 ? 2 : 3)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            <span>{formCopy.continueLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
