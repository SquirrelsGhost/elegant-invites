// Needs client fetch to /api/auth/me so public pages stay statically cacheable on Vercel Edge CDN
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, User } from "lucide-react";

interface HeaderAuthActionProps {
  loginHref: string;
  accountHref: string;
  loginLabel: string;
  accountLabel: string;
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}

export default function HeaderAuthAction({
  loginHref,
  accountHref,
  loginLabel,
  accountLabel,
  variant = "desktop",
  onNavigate,
}: HeaderAuthActionProps) {
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((json: { success?: boolean; data?: { authenticated?: boolean; user?: { name?: string } | null } }) => {
        if (active && json.success && json.data?.authenticated && json.data.user?.name) {
          setUserName(json.data.user.name);
        }
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const targetHref = userName ? accountHref : loginHref;
  const label = userName ? (userName.split(/\s+/)[0] || accountLabel) : loginLabel;

  if (variant === "mobile") {
    return (
      <Link
        href={targetHref}
        onClick={onNavigate}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--bg)]"
      >
        {userName && <User className="h-3.5 w-3.5" strokeWidth={1.8} />}
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
      </Link>
    );
  }

  return (
    <Link
      href={targetHref}
      className="group hidden items-center gap-2 rounded-full bg-[var(--ink)] py-1.5 pl-4 pr-1.5 text-xs font-semibold tracking-wide text-[var(--bg)] transition-opacity hover:opacity-92 sm:inline-flex"
    >
      {userName && <User className="h-3.5 w-3.5" strokeWidth={1.8} />}
      <span>{label}</span>
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
      </span>
    </Link>
  );
}
