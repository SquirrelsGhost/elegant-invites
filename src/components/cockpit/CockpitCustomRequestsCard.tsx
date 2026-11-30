// Needs interactive status dropdown calling PATCH /api/cockpit/requests/[id]
"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { CustomRequestRecord, CustomRequestStatus } from "@/types/upsell.types";

interface CockpitCustomRequestsCardProps {
  requests: readonly CustomRequestRecord[];
  onStatusUpdated: (id: string, status: CustomRequestStatus) => void;
}

const STATUSES: readonly CustomRequestStatus[] = ["new", "contacted", "quoted", "paid", "completed", "archived"];

export default function CockpitCustomRequestsCard({ requests, onStatusUpdated }: CockpitCustomRequestsCardProps) {
  const [busyId, setBusyId] = useState<string | null>(null);

  async function updateStatus(id: string, status: CustomRequestStatus) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/cockpit/requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = (await res.json()) as { success?: boolean };
      if (json.success) onStatusUpdated(id, status);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-[var(--ink)]">
        <Sparkles className="h-4 w-4 text-[var(--accent)]" /> Bespoke & Partner Requests ({requests.length})
      </h2>
      {requests.length === 0 ? (
        <p className="mt-4 text-xs text-[var(--ink-muted)]">No bespoke or partner requests submitted yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-[var(--border)]/70 text-xs">
          {requests.map((r) => (
            <li key={r.id} className="space-y-2 py-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-semibold text-[var(--ink)]">{r.name}</span>
                  <span className="ml-2 rounded-full bg-[var(--accent)]/12 px-2 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent)]">
                    {r.packageId}
                  </span>
                </div>
                <select
                  value={r.status}
                  disabled={busyId === r.id}
                  onChange={(e) => void updateStatus(r.id, e.target.value as CustomRequestStatus)}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)]"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <p className="text-[var(--ink-muted)]">
                {r.email}
                {r.phone ? ` · ${r.phone}` : ""}
                {r.eventType ? ` · ${r.eventType}` : ""}
                {r.eventDate ? ` · ${r.eventDate}` : ""}
                {r.budgetEur ? ` · Budget €${r.budgetEur}` : ""}
                {r.desiredDomain ? ` · ${r.desiredDomain}` : ""}
              </p>
              {r.details && <p className="rounded-xl bg-[var(--surface-muted)]/60 p-2.5 text-[11px] text-[var(--ink)]">{r.details}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
