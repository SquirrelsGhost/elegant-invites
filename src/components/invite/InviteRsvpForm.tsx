// Needs interactive form state, Framer Motion layoutId pills, and fetch() to submit guest RSVPs
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import RsvpSuccessCard from "@/components/invite/RsvpSuccessCard";
import { useVipGuest } from "@/components/invite/VipGuestContext";
import { buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { getLegalUiCopy } from "@/translations/legalDocsCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { InvitationPalette } from "@/types/invite.types";

interface InviteRsvpFormProps {
  inviteSlug: string;
  palette: InvitationPalette;
  copy: ITranslation["InvitePreview"];
  locale?: Locale;
  disabledDemo?: boolean;
}

export default function InviteRsvpForm({
  inviteSlug,
  palette,
  copy,
  locale = "EN",
  disabledDemo = false,
}: InviteRsvpFormProps) {
  const legalUi = getLegalUiCopy(locale);
  const vipGuest = useVipGuest();
  const maxGuests = vipGuest?.maxGuests ?? 12;
  const [guestName, setGuestName] = useState(() => vipGuest?.name ?? "");
  const [guestEmail, setGuestEmail] = useState("");
  const [attending, setAttending] = useState(true);
  const [partySize, setPartySize] = useState(() => Math.min(maxGuests, 2));
  const [dietaryNote, setDietaryNote] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (disabledDemo) {
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inviteSlug,
          guestName,
          guestEmail: guestEmail || null,
          attending,
          partySize: Math.min(maxGuests, partySize),
          guestCode: vipGuest?.code,
          dietaryNote: dietaryNote || null,
          message: message || null,
        }),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (json.success) {
        setSubmitted(true);
        setGuestName("");
        setGuestEmail("");
        setDietaryNote("");
        setMessage("");
      } else {
        setErrorMsg(json.error ?? "Failed to submit RSVP.");
      }
    } catch {
      setErrorMsg("Network error submitting RSVP.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return <RsvpSuccessCard message={copy.successMessage} palette={palette} onReset={() => setSubmitted(false)} />;
  }

  const inputCls = "w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none transition-colors";

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="mt-8 space-y-4 border-t pt-7" style={{ borderColor: palette.border }}>
      <h2 className="font-editorial text-center text-2xl font-semibold sm:text-3xl" style={{ color: palette.ink }}>
        {copy.rsvpTitle}
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <input
          required
          minLength={2}
          maxLength={80}
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder={copy.nameLabel}
          className={inputCls}
          style={{ borderColor: palette.border, color: palette.ink }}
        />
        <input
          type="email"
          value={guestEmail}
          onChange={(e) => setGuestEmail(e.target.value)}
          placeholder={copy.emailLabel}
          className={inputCls}
          style={{ borderColor: palette.border, color: palette.ink }}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-2xl border p-1 text-xs font-semibold" style={{ borderColor: palette.border }}>
        {([true, false] as const).map((isYes) => {
          const active = attending === isYes;
          return (
            <button
              key={String(isYes)}
              type="button"
              onClick={() => setAttending(isYes)}
              className="relative cursor-pointer rounded-xl px-3 py-2.5 transition-colors"
              style={{ color: active ? "#ffffff" : palette.ink }}
            >
              {active && (
                <motion.span
                  layoutId="rsvp-attend-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl"
                  style={{ backgroundColor: isYes ? palette.accent : palette.ink }}
                />
              )}
              <span className="relative z-10">{isYes ? copy.attendingYes : copy.attendingNo}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border px-2.5 py-1.5" style={{ borderColor: palette.border }}>
          <span className="text-[11px] font-medium opacity-75">{copy.guestsLabel}</span>
          <button
            type="button"
            onClick={() => setPartySize((n) => Math.max(1, n - 1))}
            aria-label="Decrease guests"
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border opacity-75 hover:opacity-100"
            style={{ borderColor: palette.border }}
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="w-5 text-center text-sm font-semibold">{partySize}</span>
          <button
            type="button"
            onClick={() => setPartySize((n) => Math.min(maxGuests, n + 1))}
            aria-label="Increase guests"
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border opacity-75 hover:opacity-100"
            style={{ borderColor: palette.border }}
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
        <input
          value={dietaryNote}
          onChange={(e) => setDietaryNote(e.target.value)}
          placeholder={copy.noteLabel}
          className="min-w-[180px] flex-1 rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none"
          style={{ borderColor: palette.border, color: palette.ink }}
        />
      </div>

      <textarea
        rows={2}
        maxLength={400}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={copy.rsvpMessageLabel}
        className={inputCls}
        style={{ borderColor: palette.border, color: palette.ink }}
      />

      <motion.button
        type="submit"
        disabled={submitting}
        whileTap={{ scale: 0.98 }}
        className="group relative w-full cursor-pointer overflow-hidden rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-opacity disabled:opacity-60"
        style={{ backgroundColor: palette.accent }}
      >
        <span aria-hidden="true" className="foil-shimmer pointer-events-none absolute inset-0" />
        <span className="relative z-10">{submitting ? "…" : copy.submitLabel}</span>
      </motion.button>

      {errorMsg && <p className="text-center text-xs font-medium text-amber-600">{errorMsg}</p>}

      <p className="text-center text-[11px] leading-relaxed opacity-70" style={{ color: palette.ink }}>
        {legalUi.rsvpPrivacyNotice}{" "}
        <Link href={buildLocalizedPath("/privacy", locale)} target="_blank" className="underline underline-offset-2">
          {legalUi.checkoutPrivacyLabel}
        </Link>
        .
      </p>
    </form>
  );
}
