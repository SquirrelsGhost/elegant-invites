// Needs iframe postMessage synchronization and replay counter for live Studio previewing
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { draftToExperienceData, type StudioDraftState } from "@/components/studio/studioDraftHelper";
import { getStudioFormCopy } from "@/components/studio/studioFormCopy";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";

interface StudioPhonePreviewProps {
  draft: StudioDraftState;
  locale: Locale;
}

export default function StudioPhonePreview({ draft, locale }: StudioPhonePreviewProps) {
  const [replayKey, setReplayKey] = useState(0);
  const [initialTemplate] = useState(draft.templateSlug);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const formCopy = getStudioFormCopy(locale);

  const experience = useMemo(() => draftToExperienceData(draft), [draft]);

  const sendToPreview = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      { type: "ei-studio-preview", payload: experience, replayKey },
      window.location.origin,
    );
  }, [experience, replayKey]);

  useEffect(() => {
    sendToPreview();
  }, [sendToPreview]);

  useEffect(() => {
    function onReady(event: MessageEvent<unknown>) {
      if (event.origin !== window.location.origin) return;
      if (!event.data || typeof event.data !== "object") return;
      if ((event.data as { type?: unknown }).type === "ei-studio-preview-ready") {
        sendToPreview();
      }
    }
    window.addEventListener("message", onReady);
    return () => window.removeEventListener("message", onReady);
  }, [sendToPreview]);

  return (
    <div className="sticky top-24 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 shadow-xs">
        <span className="truncate text-xs font-medium text-[var(--ink-muted)]">
          /i/<strong className="text-[var(--ink)]">{draft.slug || "your-event"}</strong>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={1.7} />
            <span>{formCopy.replayIntro}</span>
          </button>
          <Link
            href={buildLocalizedPath(`/i/${draft.templateSlug}`, locale)}
            target="_blank"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            <span>{formCopy.fullDemo}</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.7} />
          </Link>
        </div>
      </div>

      <p className="text-center text-[11px] text-[var(--ink-muted)]">{formCopy.previewHint}</p>

      <div className="mx-auto max-w-[400px] rounded-[3rem] bg-gradient-to-b from-[#332d26] via-[#1c1915] to-[#110f0d] p-[6px] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
        <div className="relative rounded-[2.65rem] bg-[#100e0c] p-2.5 pt-6">
          <div
            aria-hidden="true"
            className="mx-auto mb-2.5 h-4 w-24 rounded-full bg-[#1c1915] ring-1 ring-white/10"
          />
          <iframe
            ref={iframeRef}
            src={`/studio/preview?template=${encodeURIComponent(initialTemplate)}`}
            title="Live Invitation Preview"
            className="h-[680px] w-full rounded-[2rem] border-0 bg-black"
          />
        </div>
      </div>
    </div>
  );
}
