// Needs client form state to submit one-time password reset token and new password
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { KeyRound } from "lucide-react";
import SparkGlyph from "@/components/home/SparkGlyph";
import PasswordField from "@/components/auth/PasswordField";
import MagneticPillLink from "@/components/motion/MagneticPillLink";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";

interface ResetPasswordCardProps {
  token: string;
  copy: ITranslation["Auth"];
  locale: Locale;
}

const INPUT_CLS =
  "w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]";

export default function ResetPasswordCard({ token, copy, locale }: ResetPasswordCardProps) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/password-reset/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!json.success) {
        setError(json.error ?? "Reset failed.");
        return;
      }
      setDone(true);
    } catch {
      setError("Network error during password reset.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SpotlightCard className="mx-auto max-w-md" coreClassName="p-8 sm:p-10">
      <div className="text-center">
        <SparkGlyph className="mx-auto mb-4 h-5 w-5 text-[var(--accent)]" />
        <h1 className="font-editorial text-3xl font-semibold text-[var(--ink)]">{copy.resetTitle}</h1>
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">{copy.resetSubtitle}</p>
      </div>

      {done ? (
        <div className="mt-7 space-y-5 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
            <KeyRound className="h-5 w-5" />
          </div>
          <p className="text-sm text-[var(--ink)]">{copy.resetDone}</p>
          <Link
            href={buildLocalizedPath("/login", locale)}
            className="inline-block rounded-full bg-[var(--ink)] px-6 py-2.5 text-xs font-semibold text-[var(--bg)]"
          >
            {copy.loginTab}
          </Link>
        </div>
      ) : (
        <form onSubmit={(e) => void handleSubmit(e)} className="mt-7 space-y-4">
          <PasswordField
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onValueChange={setPassword}
            placeholder={copy.newPasswordLabel}
            className={INPUT_CLS}
          />
          {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}
          <MagneticPillLink type="submit" disabled={busy || !token} variant="primary" className="w-full justify-between">
            <span>{busy ? "…" : copy.submitReset}</span>
          </MagneticPillLink>
        </form>
      )}
    </SpotlightCard>
  );
}
