// Needs client fetch for account summary, verification email resend, and sign-out
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, MailWarning } from "lucide-react";
import AccountOrdersCard from "@/components/account/AccountOrdersCard";
import AccountPasswordCard from "@/components/account/AccountPasswordCard";
import EmailOtpVerifyPanel from "@/components/auth/EmailOtpVerifyPanel";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getCodeVerifyCopy } from "@/translations/codeVerifyCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { EventPassOrder } from "@/types/billing.types";

interface AccountDashboardProps {
  userName: string;
  locale: Locale;
  copy: ITranslation["Account"];
}

interface SummaryPayload {
  user: {
    id: string;
    name: string;
    email: string;
    emailVerifiedAt: string | null;
    isCockpitAdmin: boolean;
  };
  orders: EventPassOrder[];
  activeSessionsCount: number;
  invitationsCount: number;
}

export default function AccountDashboard({ userName, locale, copy }: AccountDashboardProps) {
  const router = useRouter();
  const [summary, setSummary] = useState<SummaryPayload | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [verifyNote, setVerifyNote] = useState<string | null>(null);
  const [showOtpBox, setShowOtpBox] = useState(false);
  const codeCopy = getCodeVerifyCopy(locale);

  useEffect(() => {
    let active = true;
    fetch("/api/account/summary")
      .then((r) => r.json())
      .then((json: { success?: boolean; data?: SummaryPayload }) => {
        if (active && json.success && json.data) setSummary(json.data);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/session", { method: "DELETE" });
    } finally {
      router.push(buildLocalizedPath("/login", locale));
      router.refresh();
    }
  }

  async function handleResend() {
    setVerifyNote(null);
    const res = await fetch("/api/auth/resend-verification", { method: "POST" });
    const json = (await res.json()) as { success?: boolean; error?: string };
    setVerifyNote(json.success ? copy.verifyMailSent : (json.error ?? "Failed to send email."));
    if (json.success) setShowOtpBox(true);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-editorial text-4xl font-semibold text-[var(--ink)]">{copy.title}</h1>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">{copy.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link href={buildLocalizedPath("/studio", locale)} className="rounded-full bg-[var(--ink)] px-5 py-2 text-xs font-semibold text-[var(--bg)]">
              {copy.openStudio}
            </Link>
            <button type="button" onClick={() => void handleLogout()} disabled={signingOut} className="cursor-pointer rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]">
              {signingOut ? "…" : copy.signOut}
            </button>
          </div>
        </div>

        <div className="mt-7 grid gap-4 rounded-2xl bg-[var(--surface-muted)] p-5 text-xs sm:grid-cols-3">
          <div>
            <div className="uppercase tracking-wider text-[var(--ink-muted)]">Host</div>
            <div className="mt-1 font-semibold text-[var(--ink)]">{summary?.user.name ?? userName}</div>
            <div className="mt-0.5 text-[var(--ink-muted)]">{summary?.user.email ?? "…"}</div>
          </div>
          <div>
            <div className="uppercase tracking-wider text-[var(--ink-muted)]">Verification</div>
            {summary?.user.emailVerifiedAt || summary?.user.isCockpitAdmin ? (
              <div className="mt-1 inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> {copy.verifiedBadge}
              </div>
            ) : (
              <div className="mt-1 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
                  <MailWarning className="h-3.5 w-3.5" /> {copy.unverifiedBadge}
                </div>
                {summary && (
                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={() => setShowOtpBox((v) => !v)} className="cursor-pointer font-semibold text-[var(--accent)] hover:underline">
                      {codeCopy.enterCodeButton}
                    </button>
                    <button type="button" onClick={() => void handleResend()} className="cursor-pointer text-[var(--ink-muted)] hover:underline">
                      {copy.resendVerify}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
          <div>
            <div className="uppercase tracking-wider text-[var(--ink-muted)]">{copy.activeSessions}</div>
            <div className="mt-1 font-semibold text-[var(--ink)]">{summary?.activeSessionsCount ?? 1}</div>
          </div>
        </div>
        {verifyNote && <p className="mt-3 text-xs font-medium text-[var(--accent)]">{verifyNote}</p>}
        {showOtpBox && summary && !summary.user.emailVerifiedAt && (
          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-5">
            <EmailOtpVerifyPanel
              compact
              email={summary.user.email}
              locale={locale}
              onVerified={() => {
                setShowOtpBox(false);
                setVerifyNote(null);
                setSummary((prev) => (prev ? { ...prev, user: { ...prev.user, emailVerifiedAt: new Date().toISOString() } } : prev));
              }}
            />
          </div>
        )}
      </div>

      <AccountOrdersCard orders={summary?.orders ?? []} copy={copy} />
      {summary && !summary.user.isCockpitAdmin && <AccountPasswordCard copy={copy} />}
    </div>
  );
}
