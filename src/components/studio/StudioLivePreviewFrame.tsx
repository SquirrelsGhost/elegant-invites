// Needs window postMessage listener and local preview state to render live edits inside the Studio iframe
"use client";

import { useEffect, useState } from "react";
import InviteStageBackdrop from "@/components/invite/InviteStageBackdrop";
import LuxuryInviteExperience from "@/components/invite/LuxuryInviteExperience";
import SignatureInviteExperience from "@/components/invite/signature/SignatureInviteExperience";
import { hasSignatureInvite } from "@/lib/signatureInvites";
import type { InviteExperienceData } from "@/types/invite.types";

interface StudioLivePreviewFrameProps {
  initialData: InviteExperienceData;
}

interface PreviewPostMessage {
  type?: unknown;
  payload?: unknown;
  replayKey?: unknown;
}

export default function StudioLivePreviewFrame({ initialData }: StudioLivePreviewFrameProps) {
  const [data, setData] = useState<InviteExperienceData>(initialData);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    function handleMessage(event: MessageEvent<unknown>) {
      if (event.origin !== window.location.origin) return;
      if (!event.data || typeof event.data !== "object") return;
      const msg = event.data as PreviewPostMessage;
      if (msg.type !== "ei-studio-preview" || !msg.payload || typeof msg.payload !== "object") return;
      const nextPayload = msg.payload as InviteExperienceData;
      if (typeof nextPayload.templateSlug !== "string") return;
      setData(nextPayload);
      if (typeof msg.replayKey === "number") setReplayKey(msg.replayKey);
    }

    window.addEventListener("message", handleMessage);
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "ei-studio-preview-ready" }, window.location.origin);
    }
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (hasSignatureInvite(data.templateSlug)) {
    return <SignatureInviteExperience key={`${data.templateSlug}-${replayKey}`} data={data} previewMode={true} />;
  }

  return (
    <InviteStageBackdrop envelopeBg={data.envelopeBg} accentColor={data.palette.accent}>
      <LuxuryInviteExperience key={`${data.templateSlug}-${replayKey}`} data={data} previewMode={true} />
    </InviteStageBackdrop>
  );
}
