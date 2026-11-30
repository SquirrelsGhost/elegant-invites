// Needs client fetch to load live PostgreSQL metrics and sign out from the Owner Cockpit
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Crown, ExternalLink, LogOut, ShieldCheck } from "lucide-react";
import CockpitCustomRequestsCard from "@/components/cockpit/CockpitCustomRequestsCard";
import CockpitPostEventCard from "@/components/cockpit/CockpitPostEventCard";
import type { EventPassOrder } from "@/types/billing.types";
import type { PricingTierId } from "@/types/invite.types";
import type { CustomRequestRecord, CustomRequestStatus } from "@/types/upsell.types";

interface CockpitDashboardProps {
  userName: string;
}

interface ConciergeItem {
  id: string;
  slug: string;
  hostsLine: string;
  ownerEmail: string | null;
  tier: PricingTierId;
  eventDate: string;
  venueCity: string;
}

interface CockpitOverviewData {
  usersCount: number;
  paidOrdersCount: number;
  totalRevenueEur: number;
  invitationsCount: number;
  publishedInvitationsCount: number;
  rsvpCount: number;
  photosCount: number;
  conciergeRequests: ConciergeItem[];
  recentOrders: EventPassOrder[];
  customRequests: CustomRequestRecord[];
  openCustomRequestsCount: number;
  postEventCandidatesCount: number;
}

export default function CockpitDashboard({ userName }: CockpitDashboardProps) {
  const router = useRouter();
  const [data, setData] = useState<CockpitOverviewData | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/cockpit/overview")
      .then((r) => r.json())
      .then((json: { success?: boolean; data?: CockpitOverviewData }) => {
        if (active && json.success && json.data) setData(json.data);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/session", { method: "DELETE" });
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  function handleRequestStatus(id: string, status: CustomRequestStatus) {
    setData((prev) =>
      prev
        ? {
            ...prev,
            customRequests: prev.customRequests.map((r) => (r.id === id ? { ...r, status } : r)),
          }
        : prev,
    );
  }

  const kpis = [
    { label: "Revenue", val: data ? `€${data.totalRevenueEur}` : "…" },
    { label: "Active Passes", val: data ? String(data.paidOrdersCount) : "…" },
    { label: "Atelier Requests", val: data ? String(data.openCustomRequestsCount) : "…" },
    { label: "Published / Total", val: data ? `${data.publishedInvitationsCount} / ${data.invitationsCount}` : "…" },
    { label: "Guest RSVPs", val: data ? String(data.rsvpCount) : "…" },
    { label: "Guest Photos", val: data ? String(data.photosCount) : "…" },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            <ShieldCheck className="h-3.5 w-3.5" /> {userName} · Zero-Trust Cockpit
          </span>
          <h1 className="font-editorial mt-2 text-4xl font-semibold text-[var(--ink)]">Owner Operations</h1>
        </div>
        <div className="flex items-center gap-2.5">
          <Link href="/studio" className="rounded-full bg-[var(--ink)] px-5 py-2 text-xs font-semibold text-[var(--bg)]">
            Open Studio
          </Link>
          <button
            type="button"
            disabled={signingOut}
            onClick={() => void handleSignOut()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <LogOut className="h-3.5 w-3.5" /> {signingOut ? "…" : "Sign Out"}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">{k.label}</p>
            <p className="font-editorial mt-1.5 text-2xl font-semibold text-[var(--ink)]">{k.val}</p>
          </div>
        ))}
      </div>

      <CockpitPostEventCard
        candidatesCount={data?.postEventCandidatesCount ?? 0}
        onSent={() => setData((prev) => (prev ? { ...prev, postEventCandidatesCount: 0 } : prev))}
      />

      <CockpitCustomRequestsCard requests={data?.customRequests ?? []} onStatusUpdated={handleRequestStatus} />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-[var(--ink)]">
            <Crown className="h-4 w-4 text-[var(--accent)]" /> Royal Concierge Queue
          </h2>
          {!data || data.conciergeRequests.length === 0 ? (
            <p className="mt-4 text-xs text-[var(--ink-muted)]">No open Royal concierge requests.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--border)]/70 text-xs">
              {data.conciergeRequests.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-semibold text-[var(--ink)]">{c.hostsLine}</p>
                    <p className="text-[var(--ink-muted)]">{c.ownerEmail ?? "Host"} · {c.eventDate} · {c.venueCity}</p>
                  </div>
                  <Link href={`/i/${c.slug}`} target="_blank" className="inline-flex items-center gap-1 font-semibold text-[var(--accent)]">
                    /i/{c.slug} <ExternalLink className="h-3 w-3" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)]">Recent Orders & Add-Ons</h2>
          {!data || data.recentOrders.length === 0 ? (
            <p className="mt-4 text-xs text-[var(--ink-muted)]">No orders recorded yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--border)]/70 text-xs">
              {data.recentOrders.map((o) => (
                <li key={o.orderId} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-semibold capitalize text-[var(--ink)]">
                      {o.orderKind === "pass" ? o.tier : o.orderKind.replace("_", " ")} · €{(o.amountCents / 100).toFixed(0)} · {o.status}
                    </p>
                    <p className="text-[var(--ink-muted)]">
                      {o.customerEmail ?? "Guest"} · {new Date(o.createdAt).toLocaleDateString()}
                      {o.addons.length > 0 ? ` · +${o.addons.join(", ")}` : ""}
                    </p>
                  </div>
                  {o.invoiceUrl && (
                    <a href={o.invoiceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[var(--accent)]">
                      Invoice <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
