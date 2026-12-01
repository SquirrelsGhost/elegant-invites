// Needs client form state to rotate password via POST /api/auth/change-password
"use client";

import { useState, type FormEvent } from "react";
import { Lock } from "lucide-react";
import PasswordField from "@/components/auth/PasswordField";
import type { ITranslation } from "@/translations/ITranslation";

interface AccountPasswordCardProps {
  copy: ITranslation["Account"];
}

const INPUT_CLS =
  "w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-2.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]";

export default function AccountPasswordCard({ copy }: AccountPasswordCardProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!json.success) {
        setMessage({ ok: false, text: json.error ?? "Failed to update password." });
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setMessage({ ok: true, text: copy.passwordUpdated });
    } catch {
      setMessage({ ok: false, text: "Network error updating password." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 space-y-4">
      <div className="flex items-center gap-2">
        <Lock className="h-4 w-4 text-[var(--accent)]" />
        <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)]">{copy.passwordTitle}</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <PasswordField required autoComplete="current-password" value={currentPassword} onValueChange={setCurrentPassword} placeholder={copy.currentPassword} className={INPUT_CLS} />
        <PasswordField required minLength={8} autoComplete="new-password" value={newPassword} onValueChange={setNewPassword} placeholder={copy.newPassword} className={INPUT_CLS} />
      </div>
      {message && (
        <p className={`text-xs font-medium ${message.ok ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
          {message.text}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="cursor-pointer rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--bg)] hover:opacity-90"
      >
        {busy ? "…" : copy.updatePassword}
      </button>
    </form>
  );
}
