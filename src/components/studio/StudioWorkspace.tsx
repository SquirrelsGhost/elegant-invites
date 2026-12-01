// Needs client state and Framer Motion tab choreography to coordinate editor & live RSVP view
"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SparkGlyph from "@/components/home/SparkGlyph";
import SpotlightCard from "@/components/motion/SpotlightCard";
import StudioEditorForm from "@/components/studio/StudioEditorForm";
import StudioExtrasPanel from "@/components/studio/StudioExtrasPanel";
import StudioPhonePreview from "@/components/studio/StudioPhonePreview";
import StudioPhotosPanel from "@/components/studio/StudioPhotosPanel";
import StudioRsvpPanel from "@/components/studio/StudioRsvpPanel";
import { buildDraftFromTemplate, recordToDraftState, type StudioDraftState } from "@/components/studio/studioDraftHelper";
import type { Locale } from "@/lib/localeCatalog";
import { getPhotoWallCopy } from "@/translations/photoWallCopy";
import { getUpsellCopy } from "@/translations/upsellCopy";
import type { ITranslation } from "@/translations/ITranslation";
import type { EventPassOrder } from "@/types/billing.types";
import type { InvitationRecord, PricingTierId } from "@/types/invite.types";
import type { AddonId } from "@/types/upsell.types";

interface StudioWorkspaceProps {
  userName: string;
  locale: Locale;
  initialTemplateSlug?: string;
  checkoutState?: string;
  checkoutSessionId?: string;
  copy: ITranslation["Studio"];
}

interface StudioApiPayload {
  invitations: InvitationRecord[];
  passByInvitationId: Record<string, PricingTierId>;
  addonsByInvitationId: Record<string, AddonId[]>;
  availablePasses: EventPassOrder[];
  canPublish: boolean;
  canWhiteLabel: boolean;
  isAdminOrDev: boolean;
}

export default function StudioWorkspace({
  userName,
  locale,
  initialTemplateSlug,
  checkoutState,
  checkoutSessionId,
  copy,
}: StudioWorkspaceProps) {
  const [invitations, setInvitations] = useState<InvitationRecord[]>([]);
  const [draft, setDraft] = useState<StudioDraftState>(() => buildDraftFromTemplate(initialTemplateSlug, locale));
  const [passByInvitationId, setPassByInvitationId] = useState<Record<string, PricingTierId>>({});
  const [addonsByInvitationId, setAddonsByInvitationId] = useState<Record<string, AddonId[]>>({});
  const [availablePasses, setAvailablePasses] = useState<EventPassOrder[]>([]);
  const [isAdminOrDev, setIsAdminOrDev] = useState(false);
  const [tab, setTab] = useState<"editor" | "rsvps" | "photos" | "extras">("editor");
  const [saving, setSaving] = useState(false);
  const photoCopy = getPhotoWallCopy(locale);
  const upsellCopy = getUpsellCopy(locale);
  const [newDraftNonce, setNewDraftNonce] = useState(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [checkoutBanner, setCheckoutBanner] = useState<string | null>(
    checkoutState === "cancelled" ? "Checkout was cancelled. Your draft remains saved." : null,
  );

  const loadStudio = useCallback(async (selectInvitationId?: string | null) => {
    const r = await fetch("/api/studio/invitations");
    const json = (await r.json()) as { success?: boolean; data?: StudioApiPayload };
    if (!json.success || !json.data) return;
    setInvitations(json.data.invitations);
    setPassByInvitationId(json.data.passByInvitationId ?? {});
    setAddonsByInvitationId(json.data.addonsByInvitationId ?? {});
    setAvailablePasses(json.data.availablePasses ?? []);
    setIsAdminOrDev(Boolean(json.data.isAdminOrDev));
    const preferred = selectInvitationId
      ? json.data.invitations.find((i) => i.id === selectInvitationId)
      : !initialTemplateSlug
        ? json.data.invitations[0]
        : undefined;
    if (preferred) setDraft(recordToDraftState(preferred));
  }, [initialTemplateSlug]);

  useEffect(() => {
    let active = true;
    async function init() {
      let verifiedInvId: string | null = null;
      if (checkoutSessionId) {
        try {
          const res = await fetch(`/api/checkout/verify?session_id=${encodeURIComponent(checkoutSessionId)}`);
          const v = (await res.json()) as { success?: boolean; data?: { status?: string; tier?: string; invitationId?: string | null } };
          if (active && v.success && v.data?.status === "paid") {
            verifiedInvId = v.data.invitationId ?? null;
            setCheckoutBanner(`Event Pass (${v.data.tier ?? "active"}) confirmed and unlocked in your Studio.`);
          }
        } catch {
          // Webhook still reconciles asynchronously
        }
        window.history.replaceState({}, "", window.location.pathname);
      }
      if (active) await loadStudio(verifiedInvId).catch(() => undefined);
    }
    void init();
    return () => { active = false; };
  }, [checkoutSessionId, loadStudio]);

  async function saveDraftAndReturnId(publish: boolean): Promise<string | null> {
    setSaving(true);
    setStatusMsg(null);
    try {
      const endpoint = draft.id ? `/api/studio/invitations/${draft.id}` : "/api/studio/invitations";
      const method = draft.id ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, published: publish ? true : draft.published }),
      });
      const json = (await res.json()) as { success?: boolean; data?: { invitation: InvitationRecord }; error?: string };
      if (!json.success || !json.data?.invitation) {
        setStatusMsg(json.error ?? "Failed to save invitation.");
        return null;
      }
      const saved = json.data.invitation;
      setDraft(recordToDraftState(saved));
      setInvitations((prev) => [saved, ...prev.filter((item) => item.id !== saved.id)]);
      setStatusMsg(saved.published ? `Published live at /i/${saved.slug}` : "Draft saved.");
      if (publish) await loadStudio(saved.id).catch(() => undefined);
      return saved.id;
    } catch {
      setStatusMsg("Network error saving invitation.");
      return null;
    } finally {
      setSaving(false);
    }
  }

  async function deleteCurrentInvitation(): Promise<void> {
    if (!draft.id) return;
    const deletedId = draft.id;
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/studio/invitations/${deletedId}`, { method: "DELETE" });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!json.success) {
        setStatusMsg(json.error ?? "Failed to delete invitation.");
        return;
      }
      const remaining = invitations.filter((i) => i.id !== deletedId);
      setInvitations(remaining);
      setDraft(remaining[0] ? recordToDraftState(remaining[0]) : buildDraftFromTemplate(undefined, locale, Math.floor(100 + Math.random() * 900)));
      setNewDraftNonce((n) => n + 1);
      setStatusMsg("Invitation deleted.");
      await loadStudio(remaining[0]?.id ?? null).catch(() => undefined);
    } catch {
      setStatusMsg("Network error deleting invitation.");
    } finally {
      setSaving(false);
    }
  }

  const activePassTier: PricingTierId | null = draft.id ? (passByInvitationId[draft.id] ?? null) : null;
  const canPublishCurrent = isAdminOrDev || activePassTier !== null || availablePasses.length > 0;
  const canWhiteLabelCurrent = isAdminOrDev || activePassTier === "royal" || (!activePassTier && availablePasses.some((p) => p.tier === "royal"));

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {checkoutBanner && (
        <div className="rounded-2xl border border-[var(--accent)]/45 bg-[var(--accent)]/12 px-5 py-3 text-xs font-semibold text-[var(--ink)]">
          {checkoutBanner}
        </div>
      )}

      <SpotlightCard coreClassName="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              <SparkGlyph className="h-2.5 w-2.5 text-[var(--accent)]" />
              {userName}
            </p>
            <h1 className="font-editorial mt-1.5 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">{copy.title}</h1>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">{copy.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {invitations.length > 0 && (
              <select
                value={draft.id ?? ""}
                onChange={(e) => {
                  const found = invitations.find((i) => i.id === e.target.value);
                  if (found) setDraft(recordToDraftState(found));
                }}
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              >
                {!draft.id && <option value="">Unsaved Draft</option>}
                {invitations.map((inv) => (
                  <option key={inv.id} value={inv.id}>
                    {inv.hostsLine} ({inv.published ? copy.publishedBadge : copy.draftBadge})
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              onClick={() => {
                setDraft(buildDraftFromTemplate(undefined, locale, Math.floor(100 + Math.random() * 900)));
                setNewDraftNonce((n) => n + 1);
                setTab("editor");
              }}
              className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              {copy.newInvite}
            </button>
            <div className="flex flex-wrap gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/70 p-1 sm:rounded-full">
              {(["editor", "rsvps", "photos", "extras"] as const).map((tKey) => {
                const active = tab === tKey;
                const label =
                  tKey === "editor"
                    ? copy.tabEditor
                    : tKey === "rsvps"
                      ? copy.tabRsvps
                      : tKey === "photos"
                        ? photoCopy.studioTabLabel
                        : upsellCopy.studioExtras.tabLabel;
                return (
                  <button
                    key={tKey}
                    type="button"
                    onClick={() => setTab(tKey)}
                    className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active ? "text-[var(--bg)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="studio-workspace-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[var(--ink)]"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SpotlightCard>

      <AnimatePresence mode="wait">
        {tab === "editor" ? (
          <motion.div
            key="studio-editor"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="grid items-start gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <StudioEditorForm
                key={newDraftNonce}
                draft={draft}
                locale={locale}
                hasInitialTemplate={Boolean(initialTemplateSlug) && newDraftNonce === 0}
                activePassTier={activePassTier}
                availablePasses={availablePasses}
                isAdminOrDev={isAdminOrDev}
                canPublish={canPublishCurrent}
                canWhiteLabel={canWhiteLabelCurrent}
                saving={saving}
                statusMsg={statusMsg}
                copy={copy}
                onChange={setDraft}
                onSave={(pub) => void saveDraftAndReturnId(pub)}
                onSaveBeforeCheckout={() => saveDraftAndReturnId(false)}
                onDelete={deleteCurrentInvitation}
              />
            </div>
            <div className="lg:col-span-5">
              <StudioPhonePreview draft={draft} locale={locale} />
            </div>
          </motion.div>
        ) : tab === "rsvps" ? (
          <motion.div
            key="studio-rsvps"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            <StudioRsvpPanel
              invitationId={draft.id}
              slug={draft.slug}
              hostsLine={draft.hostsLine}
              locale={draft.locale}
              copy={copy}
            />
          </motion.div>
        ) : tab === "photos" ? (
          <motion.div
            key="studio-photos"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            <StudioPhotosPanel invitationId={draft.id} slug={draft.slug} locale={draft.locale} />
          </motion.div>
        ) : (
          <motion.div
            key="studio-extras"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            <StudioExtrasPanel
              draft={draft}
              locale={locale}
              unlockedAddons={draft.id ? (addonsByInvitationId[draft.id] ?? []) : []}
              isAdminOrDev={isAdminOrDev}
              onUpdateExtras={(patch) => setDraft((prev) => ({ ...prev, extras: { ...prev.extras, ...patch } }))}
              onSaveBeforeCheckout={() => saveDraftAndReturnId(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
