// Needs mount effect for link verification and OTP fallback when no URL token is present
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import EmailOtpVerifyPanel from "@/components/auth/EmailOtpVerifyPanel";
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
  const [useOtpFallback, setUseOtpFallback] = useState(!token);
  const studioHref = buildLocalizedPath("/studio", locale);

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
        if (!active) return;
        if (json.success) {
          setState("ok");
          setTimeout(() => { window.location.href = studioHref; }, 1100);
        } else {
          setState("error");
        }
      })
      .catch(() => {
        if (active) setState("error");
      });
    return () => { active = false; };
  }, [token, studioHref]);

  if (useOtpFallback) {
    return (
      <SpotlightCard className="mx-auto max-w-md" coreClassName="p-8 sm:p-10">
        <EmailOtpVerifyPanel locale={locale} onVerified={() => { window.location.href = studioHref; }} />
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard className="mx-auto max-w-md" coreClassName="p-8 sm:p-10 text-center">
      <SparkGlyph className="mx-auto mb-4 h-5 w-5 text-[var(--accent)]" />
      <h1 className="font-editorial text-3xl font-semibold text-[var(--ink)]">{copy.verifyTitle}</h1>

      <div className="mt-6 space-y-5">
        {state === "pending" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-3">
            <Loader2 className="h-6 w-6 animate-spin text-[var(--accent)]" />
            <p className="text-sm text-[var(--ink-muted)]">{copy.verifyPending}</p>
          </motion.div>
        )}
        {state === "ok" && (
          <motion.div initial={{ scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-4">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="text-sm text-[var(--ink)]">{copy.verifySuccess}</p>
            <Link href={studioHref} className="inline-block rounded-full bg-[var(--ink)] px-6 py-2.5 text-xs font-semibold text-[var(--bg)]">
              {copy.goToStudio}
            </Link>
          </motion.div>
        )}
        {state === "error" && (
          <motion.div initial={{ x: -8 }} animate={{ x: [0, -8, 8, -4, 4, 0] }} transition={{ duration: 0.4 }} className="space-y-4">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <p className="text-sm text-[var(--ink-muted)]">{copy.verifyError}</p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
              <button type="button" onClick={() => setUseOtpFallback(true)} className="cursor-pointer font-semibold text-[var(--accent)] hover:underline">
                6-Digit Code →
              </button>
              <Link href={buildLocalizedPath("/login", locale)} className="text-[var(--ink-muted)] hover:underline">
                {copy.backToLogin}
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </SpotlightCard>
  );
}
