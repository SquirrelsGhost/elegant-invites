// Needs client WebCrypto PoW solver and form state for password reset requests
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import SparkGlyph from "@/components/home/SparkGlyph";
import MagneticPillLink from "@/components/motion/MagneticPillLink";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { collectDeviceTelemetry } from "@/lib/sicherheit/deviceFingerprintClient";
import { loeseLoginPoW } from "@/lib/sicherheit/loginPowClient";
import type { ITranslation } from "@/translations/ITranslation";

interface ForgotPasswordCardProps {
  copy: ITranslation["Auth"];
  locale: Locale;
}

const INPUT_CLS =
  "w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]";

export default function ForgotPasswordCard({ copy, locale }: ForgotPasswordCardProps) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const [pow, device] = await Promise.all([loeseLoginPoW(), collectDeviceTelemetry()]);
      const res = await fetch("/api/auth/password-reset/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          powTs: pow.powTs,
          powNonce: pow.powNonce,
          honeypot,
          deviceFingerprint: device.fingerprint,
        }),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!json.success) {
        setError(json.error ?? "Request failed.");
        return;
      }
      setSent(true);
    } catch {
      setError("Network error while sending reset request.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SpotlightCard className="mx-auto max-w-md" coreClassName="p-8 sm:p-10">
      <div className="text-center">
        <SparkGlyph className="mx-auto mb-4 h-5 w-5 text-[var(--accent)]" />
        <h1 className="font-editorial text-3xl font-semibold text-[var(--ink)]">{copy.forgotTitle}</h1>
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">{copy.forgotSubtitle}</p>
      </div>

      {sent ? (
        <div className="mt-7 space-y-5 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
            <MailCheck className="h-5 w-5" />
          </div>
          <p className="text-sm text-[var(--ink)]">{copy.resetSent}</p>
          <Link href={buildLocalizedPath("/login", locale)} className="inline-block text-xs font-semibold text-[var(--accent)] hover:underline">
            {copy.backToLogin}
          </Link>
        </div>
      ) : (
        <form onSubmit={(e) => void handleSubmit(e)} className="mt-7 space-y-4">
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" name="company_website" />
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={copy.emailLabel} className={INPUT_CLS} />
          {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}
          <MagneticPillLink type="submit" disabled={busy} variant="primary" className="w-full justify-between">
            <span>{busy ? copy.powSolving : copy.sendResetLink}</span>
          </MagneticPillLink>
          <p className="text-center">
            <Link href={buildLocalizedPath("/login", locale)} className="text-xs text-[var(--ink-muted)] hover:text-[var(--accent)]">
              {copy.backToLogin}
            </Link>
          </p>
        </form>
      )}
    </SpotlightCard>
  );
}
