// Needs mount effect to consume email verification token once via POST /api/auth/verify-email
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import SparkGlyph from "@/components/home/SparkGlyph";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { ITranslation } from "@/translations/ITranslation";

interface VerifyEmailCardProps {
  token: string;
  copy: ITranslation["Auth"];
  locale: Locale;
}

export default function VerifyEmailCard({ token, copy, locale }: VerifyEmailCardProps) {
  const [state, setState] = useState<"pending" | "ok" | "error">(token ? "pending" : "error");

  useEffect(() => {
    if (!token) return;
    let active = true;
    fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((r) => r.json())
      .then((json: { success?: boolean }) => {
        if (active) setState(json.success ? "ok" : "error");
      })
      .catch(() => {
        if (active) setState("error");
      });
    return () => { active = false; };
  }, [token]);

  return (
    <SpotlightCard className="mx-auto max-w-md" coreClassName="p-8 sm:p-10 text-center">
      <SparkGlyph className="mx-auto mb-4 h-5 w-5 text-[var(--accent)]" />
      <h1 className="font-editorial text-3xl font-semibold text-[var(--ink)]">{copy.verifyTitle}</h1>

      <div className="mt-6 space-y-5">
        {state === "pending" && <p className="text-sm text-[var(--ink-muted)]">{copy.verifyPending}</p>}
        {state === "ok" && (
          <>
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="text-sm text-[var(--ink)]">{copy.verifySuccess}</p>
            <Link
              href={buildLocalizedPath("/studio", locale)}
              className="inline-block rounded-full bg-[var(--ink)] px-6 py-2.5 text-xs font-semibold text-[var(--bg)]"
            >
              {copy.goToStudio}
            </Link>
          </>
        )}
        {state === "error" && (
          <>
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <p className="text-sm text-[var(--ink-muted)]">{copy.verifyError}</p>
            <Link href={buildLocalizedPath("/login", locale)} className="inline-block text-xs font-semibold text-[var(--accent)] hover:underline">
              {copy.backToLogin}
            </Link>
          </>
        )}
      </div>
    </SpotlightCard>
  );
}
