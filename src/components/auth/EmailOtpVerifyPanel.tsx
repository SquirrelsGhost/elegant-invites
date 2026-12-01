// Needs client OTP state and auto-submit fetch to POST /api/auth/verify-email
"use client";

import { useRef, useState } from "react";
import { MailCheck } from "lucide-react";
import VerificationCodeInput, { type VerificationCodeStatus } from "@/components/auth/VerificationCodeInput";
import SparkGlyph from "@/components/home/SparkGlyph";
import type { Locale } from "@/lib/localeCatalog";
import { getCodeVerifyCopy } from "@/translations/codeVerifyCopy";

interface EmailOtpVerifyPanelProps {
  email?: string;
  locale: Locale;
  onVerified: () => void;
  onSkip?: () => void;
  compact?: boolean;
}

export default function EmailOtpVerifyPanel({
  email,
  locale,
  onVerified,
  onSkip,
  compact = false,
}: EmailOtpVerifyPanelProps) {
  const copy = getCodeVerifyCopy(locale);
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<VerificationCodeStatus>("idle");
  const [statusText, setStatusText] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const submittingRef = useRef(false);

  async function verifyCode(submittedCode: string) {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setStatus("verifying");
    setStatusText(copy.verifying);
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: submittedCode }),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (json.success) {
        setStatus("success");
        setStatusText(copy.verified);
        setTimeout(onVerified, 650);
        return;
      }
      submittingRef.current = false;
      setStatus("error");
      setStatusText(json.error ?? copy.invalidCode);
    } catch {
      submittingRef.current = false;
      setStatus("error");
      setStatusText(copy.invalidCode);
    }
  }

  async function handleResend() {
    setResending(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/auth/resend-verification", { method: "POST" });
      const json = (await res.json()) as { success?: boolean; error?: string };
      setStatusText(json.success ? copy.codeResent : (json.error ?? copy.invalidCode));
    } catch {
      setStatusText(copy.invalidCode);
    } finally {
      setResending(false);
    }
  }

  return (
    <div className={compact ? "space-y-4 pt-2" : "space-y-6 text-center"}>
      {!compact && (
        <div>
          <SparkGlyph className="mx-auto mb-3 h-5 w-5 text-[var(--accent)]" />
          <div className="mx-auto mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
            <MailCheck className="h-5 w-5" />
          </div>
          <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">{copy.title}</h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
            {copy.subtitle}
            {email ? ` (${email})` : ""}
          </p>
        </div>
      )}

      <VerificationCodeInput
        value={code}
        onChange={(next) => {
          setCode(next);
          if (next.length > 0 && status === "error") {
            setStatus("idle");
            setStatusText(null);
          }
        }}
        onComplete={(c) => void verifyCode(c)}
        status={status}
        statusText={statusText}
      />

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
        <button
          type="button"
          disabled={resending || status === "verifying" || status === "success"}
          onClick={() => void handleResend()}
          className="cursor-pointer font-semibold text-[var(--accent)] hover:underline disabled:opacity-50"
        >
          {resending ? "…" : copy.resendCode}
        </button>
        {onSkip && (
          <button
            type="button"
            disabled={status === "verifying" || status === "success"}
            onClick={onSkip}
            className="cursor-pointer text-[var(--ink-muted)] hover:text-[var(--ink)] disabled:opacity-50"
          >
            {copy.skipForNow}
          </button>
        )}
      </div>
    </div>
  );
}
