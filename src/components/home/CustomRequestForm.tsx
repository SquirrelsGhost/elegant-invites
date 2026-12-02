// Needs interactive form state, honeypot protection, and fetch() to submit bespoke requests
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";
import SpotlightCard from "@/components/motion/SpotlightCard";
import LuxurySelect from "@/components/ui/LuxurySelect";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import type { UpsellCopy } from "@/translations/upsellCopy";
import type { BespokePackageId } from "@/types/upsell.types";

interface CustomRequestFormProps {
  copy: UpsellCopy["requestForm"];
  locale?: Locale;
  packageId: BespokePackageId;
  onPackageChange: (id: BespokePackageId) => void;
}

const INPUT_CLS = "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]";
const LABEL_CLS = "mb-1.5 block text-xs font-semibold text-[var(--ink-muted)]";

const PACKAGE_OPTIONS: readonly BespokePackageId[] = [
  "bespoke-design",
  "vip-concierge",
  "done-for-you-setup",
  "custom-motion-video",
  "custom-domain",
  "partner-agency",
];

export default function CustomRequestForm({ copy, locale = "EN", packageId, onPackageChange }: CustomRequestFormProps) {
  const legalUi = getLegalUiCopy(locale);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [budgetEur, setBudgetEur] = useState("");
  const [desiredDomain, setDesiredDomain] = useState("");
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/custom-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId,
          name,
          email,
          phone,
          eventType,
          eventDate,
          guestCount: guestCount ? Number(guestCount) : null,
          budgetEur: budgetEur ? Number(budgetEur) : null,
          desiredDomain,
          details,
          website,
        }),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!json.success) {
        setError(json.error ?? "Failed to submit request.");
        return;
      }
      setSent(true);
      setDetails("");
    } catch {
      setError("Network error while sending request.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="bespoke-request" className="mx-auto max-w-4xl px-5 pb-24">
      <SpotlightCard coreClassName="p-6 sm:p-10">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" /> {copy.eyebrow}
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">{copy.title}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">{copy.subtitle}</p>
        </div>

        {sent ? (
          <div className="mt-8 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-[var(--accent)]" />
            <h3 className="font-editorial mt-3 text-2xl font-semibold text-[var(--ink)]">{copy.successTitle}</h3>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">{copy.successBody}</p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-5 cursor-pointer rounded-full border border-[var(--border)] px-5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
            >
              {copy.sendAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void handleSubmit(e)} className="mt-8 space-y-4">
            <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div>
              <label className={LABEL_CLS}>{copy.packageLabel}</label>
              <LuxurySelect
                value={packageId}
                ariaLabel={copy.packageLabel}
                options={PACKAGE_OPTIONS.map((opt) => ({ value: opt, label: copy.packageLabels[opt] }))}
                onChange={(v) => onPackageChange(v as BespokePackageId)}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL_CLS}>{copy.nameLabel}</label>
                <input required minLength={2} maxLength={90} value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLS} />
              </div>
              <div>
                <label className={LABEL_CLS}>{copy.emailLabel}</label>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT_CLS} />
              </div>
              <div>
                <label className={LABEL_CLS}>{copy.phoneLabel}</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+49 / +90 …" className={INPUT_CLS} />
              </div>
              <div>
                <label className={LABEL_CLS}>{copy.eventTypeLabel}</label>
                <input value={eventType} onChange={(e) => setEventType(e.target.value)} placeholder="Wedding / Kına / Sünnet / VIP" className={INPUT_CLS} />
              </div>
              <div>
                <label className={LABEL_CLS}>{copy.eventDateLabel}</label>
                <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className={INPUT_CLS} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLS}>{copy.guestCountLabel}</label>
                  <input type="number" min={1} max={5000} value={guestCount} onChange={(e) => setGuestCount(e.target.value)} className={INPUT_CLS} />
                </div>
                <div>
                  <label className={LABEL_CLS}>{copy.budgetLabel}</label>
                  <input type="number" min={20} max={50000} value={budgetEur} onChange={(e) => setBudgetEur(e.target.value)} placeholder="250" className={INPUT_CLS} />
                </div>
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>{copy.domainLabel}</label>
              <input value={desiredDomain} onChange={(e) => setDesiredDomain(e.target.value)} placeholder="aylin-and-emre.de" className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>{copy.detailsLabel}</label>
              <textarea rows={3} maxLength={1500} value={details} onChange={(e) => setDetails(e.target.value)} placeholder={copy.detailsPlaceholder} className={INPUT_CLS} />
            </div>
            {error && <p className="text-center text-xs font-medium text-amber-600">{error}</p>}
            <p className="text-center text-[11px] text-[var(--ink-muted)]">
              {legalUi.requestPrivacyNotice}{" "}
              <Link href={buildLocalizedPath("/privacy", locale)} target="_blank" className="underline hover:text-[var(--ink)]">
                {legalUi.checkoutPrivacyLabel}
              </Link>
              .
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="w-full cursor-pointer rounded-full bg-[var(--accent)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)] transition-opacity hover:opacity-92"
            >
              {submitting ? copy.submittingLabel : copy.submitLabel}
            </button>
          </form>
        )}
      </SpotlightCard>
    </section>
  );
}
