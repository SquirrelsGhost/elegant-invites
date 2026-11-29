// Needs in-view detection to press the postmark onto the reply card
"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import PeonyBloom from "@/components/invite/peony/PeonyBloom";
import { REPLY_VARS } from "@/components/invite/peony/peonyPalette";
import InviteReveal from "@/components/invite/signature/InviteReveal";

interface PeonyReplyCardProps {
  chapter: string;
  lead: string;
  form: ReactNode;
  craftedLabel: string | null;
  replayLabel: string;
  onReplay: () => void;
}

/** Final act: a reply card with a painted peony stamp; the postmark is pressed on as it scrolls into view. */
export default function PeonyReplyCard({ chapter, lead, form, craftedLabel, replayLabel, onReplay }: PeonyReplyCardProps) {
  const reduced = useReducedMotion();
  const view = { once: true, margin: "0px 0px -20% 0px" };

  return (
    <section className="inv-root vc-finale pa-reply" style={REPLY_VARS}>
      <div className="pa-postage" aria-hidden="true">
        <span className="pa-stamp">
          <span className="pa-stamp-face">
            <PeonyBloom className="pa-stamp-bloom" painted layers={3} seed={13} leaves={[130, 230]} />
          </span>
        </span>
        <motion.svg
          viewBox="0 0 150 90"
          className="pa-postmark"
          initial={reduced ? false : { opacity: 0, scale: 1.7, rotate: -4 }}
          whileInView={{ opacity: 0.7, scale: 1, rotate: -13 }}
          viewport={view}
          transition={{ duration: 0.35, delay: 0.5, ease: [0.3, 0, 0.2, 1] }}
        >
          <circle cx="45" cy="45" r="34" />
          <circle cx="45" cy="45" r="25" />
          <path d="M84 27q9-7 18 0t18 0t18 0M84 39q9-7 18 0t18 0t18 0M84 51q9-7 18 0t18 0t18 0M84 63q9-7 18 0t18 0t18 0" />
        </motion.svg>
      </div>

      <div className="vc-finale-inner">
        <InviteReveal>
          <p className="vc-chapter">{chapter}</p>
          <p className="vc-finale-title font-editorial">{lead}</p>
        </InviteReveal>
        <div className="vc-finale-form">{form}</div>

        <div className="mt-14 flex flex-col items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em]">
          <button type="button" onClick={onReplay} className="inline-flex cursor-pointer items-center gap-1.5 uppercase opacity-60 transition-opacity hover:opacity-100">
            <RotateCcw className="h-3 w-3" />
            {replayLabel}
          </button>
          {craftedLabel && (
            <Link href="/?ref=invite" className="font-medium opacity-50 transition-opacity hover:opacity-100">
              {craftedLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
