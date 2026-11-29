// Needs fetch() + clipboard copy to load live guest RSVPs and export CSV
"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import QrCodeCard from "@/components/studio/QrCodeCard";
import { SITE_ORIGIN } from "@/lib/constants";
import { buildWhatsAppShareUrl } from "@/lib/inviteUtils";
import type { Locale } from "@/lib/localeCatalog";
import type { ITranslation } from "@/translations/ITranslation";
import type { RsvpSubmission, RsvpSummary } from "@/types/invite.types";

interface StudioRsvpPanelProps {
  invitationId: string | null;
  slug: string;
  hostsLine: string;
  locale: Locale;
  copy: ITranslation["Studio"];
}

export default function StudioRsvpPanel({ invitationId, slug, hostsLine, locale, copy }: StudioRsvpPanelProps) {
  const [summary, setSummary] = useState<RsvpSummary>({ totalResponses: 0, attendingResponses: 0, attendingGuests: 0, declinedCount: 0 });
  const [rsvps, setRsvps] = useState<RsvpSubmission[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const inviteUrl = `${SITE_ORIGIN}/i/${slug}`;
  const whatsappUrl = buildWhatsAppShareUrl(inviteUrl, hostsLine, locale);

  useEffect(() => {
    if (!invitationId) return;
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/studio/invitations/${invitationId}/rsvps`);
        const json = (await res.json()) as { success?: boolean; data?: { summary: RsvpSummary; rsvps: RsvpSubmission[] } };
        if (active && json.success && json.data) {
          setSummary(json.data.summary);
          setRsvps(json.data.rsvps);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [invitationId]);

  async function handleCopy() {
    await navigator.clipboard?.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  if (!invitationId) {
    return (
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
        Save your draft first to unlock your live RSVP tracker, CSV export, and printable QR code.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Confirmed Guests", val: summary.attendingGuests },
          { label: "Total RSVPs", val: summary.totalResponses },
          { label: "Declined", val: summary.declinedCount },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs uppercase tracking-wider text-[var(--ink-muted)]">{kpi.label}</p>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[var(--ink)]">{kpi.val}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-semibold text-[var(--bg)]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copy.copyLink}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[var(--accent)]" /> {copy.shareWhatsApp}
            </a>
            <a
              href={`/api/studio/invitations/${invitationId}/rsvps?format=csv`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent)]" /> {copy.exportCsv}
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {loading ? (
              <p className="p-6 text-sm text-[var(--ink-muted)]">Loading guest responses…</p>
            ) : rsvps.length === 0 ? (
              <p className="p-6 text-sm text-[var(--ink-muted)]">No RSVPs recorded yet for /i/{slug}.</p>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {rsvps.map((r) => (
                  <div key={r.id} className="flex flex-wrap items-start justify-between gap-3 p-4 text-sm">
                    <div>
                      <p className="font-semibold text-[var(--ink)]">{r.guestName}</p>
                      {(r.dietaryNote || r.message) && (
                        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                          {[r.dietaryNote, r.message].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        r.attending
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      {r.attending ? `Attending (${r.partySize})` : "Declined"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <QrCodeCard url={inviteUrl} slug={slug} />
        </div>
      </div>
    </div>
  );
}
