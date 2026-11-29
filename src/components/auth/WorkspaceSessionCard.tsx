// Needs fetch() for sign-out action via DELETE /api/auth/session
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface WorkspaceSessionCardProps {
  title: string;
  subtitle: string;
  userId: string;
  userName: string;
  permissions: readonly string[];
  primaryLink?: { href: string; label: string };
}

export default function WorkspaceSessionCard({
  title,
  subtitle,
  userId,
  userName,
  permissions,
  primaryLink,
}: WorkspaceSessionCardProps) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/session", { method: "DELETE" });
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-editorial text-4xl font-semibold text-[var(--ink)]">{title}</h1>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => void handleLogout()}
          disabled={signingOut}
          className="cursor-pointer rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
        >
          {signingOut ? "…" : "Sign Out"}
        </button>
      </div>

      <dl className="mt-8 grid gap-4 rounded-2xl bg-[var(--surface-muted)] p-5 text-xs sm:grid-cols-3">
        <div>
          <dt className="uppercase tracking-wider text-[var(--ink-muted)]">Host</dt>
          <dd className="mt-1 font-semibold text-[var(--ink)]">{userName}</dd>
        </div>
        <div>
          <dt className="uppercase tracking-wider text-[var(--ink-muted)]">Verified ID</dt>
          <dd className="mt-1 font-mono text-[var(--ink)]">{userId}</dd>
        </div>
        <div>
          <dt className="uppercase tracking-wider text-[var(--ink-muted)]">Capabilities</dt>
          <dd className="mt-1 font-mono text-[var(--ink)]">{permissions.join(", ") || "none"}</dd>
        </div>
      </dl>

      {primaryLink && (
        <div className="mt-6">
          <Link
            href={primaryLink.href}
            className="inline-block rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--bg)]"
          >
            {primaryLink.label}
          </Link>
        </div>
      )}
    </div>
  );
}
