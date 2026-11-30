// Needs two-step inline confirmation state before deleting a Studio invitation
"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

interface StudioDeleteButtonProps {
  disabled: boolean;
  onDelete: () => Promise<void>;
}

export default function StudioDeleteButton({ disabled, onDelete }: StudioDeleteButtonProps) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleConfirm() {
    setBusy(true);
    try {
      await onDelete();
    } finally {
      setBusy(false);
      setConfirming(false);
    }
  }

  if (confirming) {
    return (
      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          disabled={busy || disabled}
          onClick={() => void handleConfirm()}
          className="cursor-pointer rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
        >
          {busy ? "…" : "Confirm Delete"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => setConfirming(false)}
          className="cursor-pointer rounded-full border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => setConfirming(true)}
      className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-500/35 px-4 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-500/10 dark:text-rose-400"
    >
      <Trash2 className="h-3.5 w-3.5" />
      <span>Delete</span>
    </button>
  );
}
