// Needs click state to trigger POST /api/cockpit/post-event-reminders
"use client";

import { useState } from "react";
import { BookHeart, Send } from "lucide-react";

interface CockpitPostEventCardProps {
  candidatesCount: number;
  onSent: () => void;
}

export default function CockpitPostEventCard({ candidatesCount, onSent }: CockpitPostEventCardProps) {
  const [sending, setSending] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);

  async function triggerCampaign() {
    setSending(true);
    setResultMsg(null);
    try {
      const res = await fetch("/api/cockpit/post-event-reminders", { method: "POST" });
      const json = (await res.json()) as {
        success?: boolean;
        data?: { sentCount: number; skippedCount: number };
        error?: string;
      };
      if (json.success && json.data) {
        setResultMsg(`Sent ${json.data.sentCount} Memory Book upsell emails (${json.data.skippedCount} skipped).`);
        onSent();
      } else {
        setResultMsg(json.error ?? "Failed to dispatch reminders.");
      }
    } catch {
      setResultMsg("Network error triggering post-event reminders.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-xs">
      <div>
        <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--ink)]">
          <BookHeart className="h-4 w-4 text-[var(--accent)]" /> Post-Event Memory Book Upsell
        </h2>
        <p className="mt-1 text-[var(--ink-muted)]">
          {candidatesCount} completed celebration(s) ready for the €29 Memory Book PDF & 5-Year Archive email.
        </p>
        {resultMsg && <p className="mt-1.5 font-semibold text-[var(--accent)]">{resultMsg}</p>}
      </div>
      <button
        type="button"
        disabled={sending || candidatesCount === 0}
        onClick={() => void triggerCampaign()}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-ink)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Send className="h-3.5 w-3.5" />
        <span>{sending ? "Sending…" : "Send Upsell Emails"}</span>
      </button>
    </div>
  );
}
