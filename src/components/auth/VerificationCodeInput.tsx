// Needs Framer Motion animations, input focus refs, and auto-submit on the last digit
"use client";

import { Fragment, useEffect, useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

export type VerificationCodeStatus = "idle" | "verifying" | "success" | "error";

interface VerificationCodeInputProps {
  value: string;
  onChange: (next: string) => void;
  onComplete: (code: string) => void;
  status: VerificationCodeStatus;
  length?: number;
  autoFocus?: boolean;
  disabled?: boolean;
  label?: string;
  statusText?: string | null;
}

const SLOT_TONES: Record<VerificationCodeStatus, string> = {
  idle: "border-[var(--border)] bg-transparent text-[var(--ink)] focus-within:border-[var(--accent)]",
  verifying: "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--ink)]",
  success: "border-emerald-500 bg-emerald-500/12 text-emerald-500",
  error: "border-rose-500 bg-rose-500/10 text-rose-500",
};

export default function VerificationCodeInput({
  value, onChange, onComplete, status, length = 6, autoFocus = true, disabled = false, label, statusText,
}: VerificationCodeInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const lastSubmittedRef = useRef<string | null>(null);
  const onChangeRef = useRef(onChange);
  const reduced = useReducedMotion();

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (autoFocus && !disabled) inputRefs.current[0]?.focus();
  }, [autoFocus, disabled]);

  useEffect(() => {
    if (value.length < length) lastSubmittedRef.current = null;
  }, [value, length]);

  useEffect(() => {
    if (status !== "error") return;
    const t = setTimeout(() => { lastSubmittedRef.current = null; onChangeRef.current(""); inputRefs.current[0]?.focus(); }, 550);
    return () => clearTimeout(t);
  }, [status]);

  function applyDigits(raw: string, nextIdx?: number) {
    const clean = raw.replace(/\D/g, "").slice(0, length);
    onChange(clean);
    if (typeof nextIdx === "number") inputRefs.current[Math.max(0, Math.min(length - 1, nextIdx))]?.focus();
    if (clean.length === length && lastSubmittedRef.current !== clean && status !== "verifying" && status !== "success") {
      lastSubmittedRef.current = clean;
      onComplete(clean);
    }
  }

  function handleSlotChange(idx: number, rawInput: string) {
    const digitsOnly = rawInput.replace(/\D/g, "");
    if (!digitsOnly) {
      const chars = value.split(""); chars[idx] = "";
      onChange(chars.join("").slice(0, length));
      return;
    }
    if (digitsOnly.length > 1) {
      const merged = `${value.slice(0, idx)}${digitsOnly}`.slice(0, length);
      applyDigits(merged, merged.length);
      return;
    }
    const chars = Array.from({ length }, (_, i) => value[i] ?? "");
    chars[idx] = digitsOnly;
    applyDigits(chars.join("").replace(/\s/g, ""), idx + 1 < length ? idx + 1 : idx);
  }

  function handleKeyDown(idx: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (value[idx]) onChange(`${value.slice(0, idx)}${value.slice(idx + 1)}`);
      else if (idx > 0) { onChange(`${value.slice(0, idx - 1)}${value.slice(idx)}`); inputRefs.current[idx - 1]?.focus(); }
    } else if (e.key === "ArrowLeft" && idx > 0) inputRefs.current[idx - 1]?.focus();
    else if (e.key === "ArrowRight" && idx + 1 < length) inputRefs.current[idx + 1]?.focus();
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    e.preventDefault();
    applyDigits(pasted, pasted.length - 1);
  }

  return (
    <div dir="ltr" className="space-y-2.5">
      {label && <p className="text-center text-xs text-[var(--ink-muted)]">{label}</p>}
      <motion.div
        animate={status === "error" && !reduced ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto flex w-full max-w-[320px] items-center justify-center gap-1 sm:gap-2"
      >
        {Array.from({ length }, (_, idx) => {
          const digit = value[idx] ?? "";
          const slotAnim =
            status === "verifying" && !reduced ? { y: [0, -5, 0], transition: { duration: 0.65, repeat: Infinity, delay: idx * 0.08 } }
              : status === "success" && !reduced ? { scale: [1, 1.09, 1], transition: { duration: 0.35, delay: idx * 0.03 } }
                : { y: 0, scale: 1 };
          return (
            <Fragment key={idx}>
              {length === 6 && idx === 3 && <span aria-hidden="true" className="shrink-0 px-0.5 text-xs font-bold text-[var(--accent)]/70">·</span>}
              <motion.div animate={slotAnim} className={`relative flex h-11 min-w-0 flex-1 max-w-[44px] items-center justify-center rounded-xl border transition-colors sm:h-14 sm:w-11 sm:flex-none ${SLOT_TONES[status]}`}>
                <input
                  ref={(el) => { inputRefs.current[idx] = el; }}
                  type="text" inputMode="numeric" autoComplete={idx === 0 ? "one-time-code" : "off"} maxLength={idx === 0 ? length : 1}
                  disabled={disabled || status === "verifying" || status === "success"} value={digit}
                  onChange={(e) => handleSlotChange(idx, e.target.value)} onKeyDown={(e) => handleKeyDown(idx, e)} onPaste={handlePaste}
                  aria-label={`Code digit ${idx + 1}`}
                  className="h-full w-full bg-transparent text-center font-mono text-lg font-semibold text-transparent caret-[var(--accent)] outline-none"
                />
                {digit && (
                  <motion.span key={`${idx}-${digit}`} initial={reduced ? false : { scale: 0.6, y: 6, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 420, damping: 22 }} aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center font-editorial text-xl font-semibold sm:text-2xl">
                    {digit}
                  </motion.span>
                )}
              </motion.div>
            </Fragment>
          );
        })}
      </motion.div>
      {(status === "verifying" || status === "success" || statusText) && (
        <div role={status === "error" ? "alert" : "status"} aria-live="polite" className="flex items-center justify-center gap-1.5 text-xs font-medium">
          {status === "verifying" && <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent)]" />}
          {status === "success" && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
          <span className={status === "error" ? "text-rose-500" : status === "success" ? "text-emerald-500" : "text-[var(--accent)]"}>{statusText}</span>
        </div>
      )}
    </div>
  );
}
