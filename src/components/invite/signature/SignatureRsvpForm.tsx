// Needs interactive form state and fetch() to submit live guest RSVP responses
"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import InviteDivider from "@/components/invite/signature/InviteDivider";
import InviteReveal from "@/components/invite/signature/InviteReveal";
import RsvpAttendToggle from "@/components/invite/signature/RsvpAttendToggle";
import RsvpField from "@/components/invite/signature/RsvpField";
import RsvpGuestStepper from "@/components/invite/signature/RsvpGuestStepper";
import RsvpSuccessPanel from "@/components/invite/signature/RsvpSuccessPanel";
import { useVipGuest } from "@/components/invite/VipGuestContext";
import { INVITE_EASE } from "@/lib/inviteTheme";
import type { ITranslation } from "@/translations/ITranslation";

interface SignatureRsvpFormProps {
  inviteSlug: string;
  copy: ITranslation["InvitePreview"];
  disabledDemo?: boolean;
  /** Skip the built-in divider and title when a parent scene provides its own heading. */
  bare?: boolean;
}

export default function SignatureRsvpForm({ inviteSlug, copy, disabledDemo = false, bare = false }: SignatureRsvpFormProps) {
  const vipGuest = useVipGuest();
  const maxGuests = vipGuest?.maxGuests ?? 12;
  const [guestName, setGuestName] = useState(() => vipGuest?.name ?? "");
  const [guestEmail, setGuestEmail] = useState("");
  const [attending, setAttending] = useState(true);
  const [partySize, setPartySize] = useState(() => Math.min(maxGuests, 2));
  const [dietaryNote, setDietaryNote] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const reduced = useReducedMotion();

  function finish() {
    setDone(true);
    setGuestName("");
    setGuestEmail("");
    setDietaryNote("");
    setMessage("");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    if (disabledDemo) return finish();
    setSubmitting(true);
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
      if (json.success) finish();
      else setErrorMsg(json.error ?? copy.rsvpError);
    } catch {
      setErrorMsg(copy.rsvpError);
    } finally {
      setSubmitting(false);
    }
  }

  const swap = reduced ? { opacity: 0 } : { opacity: 0, y: 16 };
  const collapse = { height: 0, opacity: 0 };

  return (
    <section className={bare ? "" : "mt-12"}>
      {!bare && (
        <InviteReveal>
          <InviteDivider className="mb-5" />
          <h2 className="inv-section-title font-editorial">{copy.rsvpTitle}</h2>
        </InviteReveal>
      )}

      <InviteReveal className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          {done ? (
            <motion.div key="done" initial={swap} animate={{ opacity: 1, y: 0 }} exit={swap} transition={{ duration: 0.5 }}>
              <RsvpSuccessPanel message={copy.successMessage} againLabel={copy.rsvpAgain} onAgain={() => setDone(false)} />
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={(e) => void onSubmit(e)}
              className="space-y-5"
              initial={swap}
              animate={{ opacity: 1, y: 0 }}
              exit={swap}
              transition={{ duration: 0.4 }}
            >
              <RsvpAttendToggle
                attending={attending}
                yesLabel={copy.attendingYes}
                noLabel={copy.attendingNo}
                groupLabel={copy.rsvpTitle}
                onChange={setAttending}
              />
              <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                <RsvpField label={copy.nameLabel} value={guestName} onValueChange={setGuestName} required minLength={2} maxLength={80} />
                <RsvpField label={copy.emailLabel} value={guestEmail} onValueChange={setGuestEmail} type="email" />
              </div>

              <AnimatePresence initial={false}>
                {attending && (
                  <motion.div
                    key="details"
                    className="overflow-hidden"
                    initial={reduced ? false : collapse}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduced ? { opacity: 0 } : collapse}
                    transition={{ duration: 0.5, ease: INVITE_EASE }}
                  >
                    <div className="space-y-3 pt-2 pb-1">
                      <RsvpGuestStepper label={copy.guestsLabel} value={partySize} max={maxGuests} onChange={setPartySize} />
                      <RsvpField label={copy.noteLabel} value={dietaryNote} onValueChange={setDietaryNote} maxLength={200} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <RsvpField label={copy.rsvpMessageLabel} value={message} onValueChange={setMessage} maxLength={400} multiline />

              <button type="submit" disabled={submitting} aria-busy={submitting} className="inv-cta !mt-8">
                {submitting && <span className="inv-spinner" aria-hidden="true" />}
                <span className="relative">{copy.submitLabel}</span>
              </button>
              {errorMsg && (
                <p role="alert" className="text-center text-xs font-medium">
                  {errorMsg}
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </InviteReveal>
    </section>
  );
}
