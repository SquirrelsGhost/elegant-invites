// Needs browser WebCrypto PoW solver, device telemetry, checkout verify check, Framer Motion transitions, and form state
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, Sparkles } from "lucide-react";
import EmailOtpVerifyPanel from "@/components/auth/EmailOtpVerifyPanel";
import PasswordField from "@/components/auth/PasswordField";
import VerificationCodeInput, { type VerificationCodeStatus } from "@/components/auth/VerificationCodeInput";
import SparkGlyph from "@/components/home/SparkGlyph";
import MagneticPillLink from "@/components/motion/MagneticPillLink";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { collectDeviceTelemetry } from "@/lib/sicherheit/deviceFingerprintClient";
import { loeseLoginPoW } from "@/lib/sicherheit/loginPowClient";
import { getCodeVerifyCopy } from "@/translations/codeVerifyCopy";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import type { ITranslation } from "@/translations/ITranslation";

interface LoginPortalCardProps {
  copy: ITranslation["Auth"];
  locale: Locale;
  redirectTo?: string;
  initialMode?: "login" | "register";
  checkoutSessionId?: string;
}

const INPUT_CLS =
  "w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]";

export default function LoginPortalCard({
  copy,
  locale,
  redirectTo = "/studio",
  initialMode = "login",
  checkoutSessionId,
}: LoginPortalCardProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [needsTotp, setNeedsTotp] = useState(false);
  const [totpStatus, setTotpStatus] = useState<VerificationCodeStatus>("idle");
  const [pendingVerifyRedirect, setPendingVerifyRedirect] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paidBanner, setPaidBanner] = useState(false);
  const [paidEmailHint, setPaidEmailHint] = useState<string | null>(null);
  const [paidTemplateSlug, setPaidTemplateSlug] = useState<string | null>(null);
  const legalUi = getLegalUiCopy(locale);
  const codeCopy = getCodeVerifyCopy(locale);

  useEffect(() => {
    if (!checkoutSessionId) return;
    let active = true;
    fetch(`/api/checkout/verify?session_id=${encodeURIComponent(checkoutSessionId)}`)
      .then((r) => r.json())
      .then((json: { success?: boolean; data?: { status?: string; accountExists?: boolean; maskedEmail?: string | null; templateSlug?: string | null } }) => {
        if (!active || !json.success || json.data?.status !== "paid") return;
        setPaidBanner(true);
        setPaidEmailHint(json.data.maskedEmail ?? null);
        setPaidTemplateSlug(json.data.templateSlug ?? null);
        setMode(json.data.accountExists ? "login" : "register");
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, [checkoutSessionId]);

  async function performAuth(overrideTotp?: string) {
    const activeTotp = overrideTotp ?? totpCode;
    setBusy(true);
    setError(null);
    if (needsTotp) setTotpStatus("verifying");
    try {
      const [pow, device] = await Promise.all([loeseLoginPoW(), collectDeviceTelemetry()]);
      const endpoint = mode === "login" ? "/api/auth/session" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: mode === "register" ? name : undefined,
          email,
          password,
          totpCode: needsTotp ? activeTotp : undefined,
          powTs: pow.powTs,
          powNonce: pow.powNonce,
          honeypot,
          deviceFingerprint: device.fingerprint,
          checkoutSessionId,
        }),
      });
      const json = (await res.json()) as { success?: boolean; data?: { status?: string }; error?: string };
      if (json.success && json.data?.status === "ok") {
        const nextUrl =
          paidTemplateSlug && redirectTo.includes("/studio") && !redirectTo.includes("template=")
            ? `${redirectTo}${redirectTo.includes("?") ? "&" : "?"}template=${encodeURIComponent(paidTemplateSlug)}`
            : redirectTo;
        if (mode === "register") {
          setPendingVerifyRedirect(nextUrl);
          return;
        }
        if (needsTotp) {
          setTotpStatus("success");
          setTimeout(() => { window.location.href = nextUrl; }, 550);
          return;
        }
        window.location.href = nextUrl;
        return;
      }
      if (json.data?.status === "totp_required") {
        setNeedsTotp(true);
        setTotpStatus("idle");
        setBusy(false);
        return;
      }
      if (needsTotp) setTotpStatus("error");
      setError(json.error ?? "Authentication failed.");
    } catch {
      if (needsTotp) setTotpStatus("error");
      setError("Network error during authentication.");
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void performAuth();
  }

  if (pendingVerifyRedirect) {
    return (
      <SpotlightCard className="mx-auto max-w-md" coreClassName="p-8 sm:p-10">
        <EmailOtpVerifyPanel
          email={email}
          locale={locale}
          onVerified={() => { window.location.href = pendingVerifyRedirect; }}
          onSkip={() => { window.location.href = pendingVerifyRedirect; }}
        />
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard className="mx-auto max-w-md" coreClassName="p-8 sm:p-10">
      {paidBanner && (
        <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-3.5 text-xs text-[var(--ink)]">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
          <span>
            {copy.checkoutPaidBanner}
            {paidEmailHint ? ` (${paidEmailHint})` : ""}
          </span>
        </div>
      )}

      <div className="text-center">
        <SparkGlyph className="mx-auto mb-4 h-5 w-5 text-[var(--accent)]" />
        <h1 className="font-editorial text-4xl font-semibold text-[var(--ink)]">{copy.title}</h1>
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">{copy.subtitle}</p>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/75 p-1">
        {(["login", "register"] as const).map((tab) => {
          const active = mode === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => { setMode(tab); setError(null); }}
              className={`relative cursor-pointer rounded-full py-2 text-xs font-semibold transition-colors ${
                active ? "text-[var(--bg)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="auth-mode-tab"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[var(--ink)]"
                />
              )}
              <span className="relative z-10">{tab === "login" ? copy.loginTab : copy.registerTab}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 space-y-4">
        <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" name="company_website" />

        <AnimatePresence initial={false}>
          {mode === "register" && (
            <motion.div
              key="register-name"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} placeholder={copy.nameLabel} className={INPUT_CLS} />
            </motion.div>
          )}
        </AnimatePresence>

        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={copy.emailLabel} className={INPUT_CLS} />
        <PasswordField
          required
          minLength={8}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          value={password}
          onValueChange={setPassword}
          placeholder={copy.passwordLabel}
          className={INPUT_CLS}
        />

        {mode === "login" && (
          <div className="flex justify-end">
            <Link href={buildLocalizedPath("/forgot-password", locale)} className="text-xs text-[var(--ink-muted)] hover:text-[var(--accent)]">
              {copy.forgotPasswordLink}
            </Link>
          </div>
        )}

        <AnimatePresence initial={false}>
          {needsTotp && (
            <motion.div key="totp-field" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden py-1">
              <VerificationCodeInput
                value={totpCode}
                onChange={(next) => {
                  setTotpCode(next);
                  if (totpStatus === "error") {
                    setTotpStatus("idle");
                    setError(null);
                  }
                }}
                onComplete={(code) => void performAuth(code)}
                status={totpStatus}
                label={codeCopy.totpPrompt}
                statusText={totpStatus === "verifying" ? codeCopy.verifying : totpStatus === "success" ? codeCopy.verified : null}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}

        {mode === "register" && (
          <p className="text-[11px] leading-relaxed text-[var(--ink-muted)]">
            {legalUi.registerLegalPrefix}{" "}
            <Link href={buildLocalizedPath("/terms", locale)} target="_blank" className="underline hover:text-[var(--ink)]">
              {legalUi.checkoutTermsLabel}
            </Link>{" "}
            &amp;{" "}
            <Link href={buildLocalizedPath("/privacy", locale)} target="_blank" className="underline hover:text-[var(--ink)]">
              {legalUi.checkoutPrivacyLabel}
            </Link>
            . {legalUi.registerLegalOptOut}
          </p>
        )}

        <MagneticPillLink type="submit" disabled={busy} variant="primary" className="w-full justify-between">
          <span className="inline-flex items-center gap-2">
            {busy && <ShieldCheck className="h-4 w-4 animate-pulse" strokeWidth={1.6} />}
            {busy ? copy.powSolving : mode === "login" ? copy.submitLogin : copy.submitRegister}
          </span>
        </MagneticPillLink>
      </form>
    </SpotlightCard>
  );
}
