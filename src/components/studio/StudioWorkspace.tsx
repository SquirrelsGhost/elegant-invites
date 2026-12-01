// Needs client state, localStorage draft persistence, and Framer Motion navigation choreography
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SparkGlyph from "@/components/home/SparkGlyph";
import SpotlightCard from "@/components/motion/SpotlightCard";
import StudioBottomNav from "@/components/studio/StudioBottomNav";
import StudioEditorForm from "@/components/studio/StudioEditorForm";
import StudioExtrasPanel from "@/components/studio/StudioExtrasPanel";
import StudioNavTabs from "@/components/studio/StudioNavTabs";
import StudioPhonePreview from "@/components/studio/StudioPhonePreview";
import StudioPhotosPanel from "@/components/studio/StudioPhotosPanel";
import StudioRsvpPanel from "@/components/studio/StudioRsvpPanel";
import { buildDraftFromTemplate, recordToDraftState, type StudioDraftState } from "@/components/studio/studioDraftHelper";
import {
  loadPersistedStudioState,
  savePersistedStudioState,
  type PersistedStudioState,
  type StudioEditorStep,
  type StudioWorkspaceTab,
} from "@/components/studio/studioLocalPersistence";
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
  const [tab, setTab] = useState<StudioWorkspaceTab>("editor");
  const [editorStep, setEditorStep] = useState<StudioEditorStep>(initialTemplateSlug ? 2 : 1);
  const [dirty, setDirty] = useState(false);
  const dirtyRef = useRef(false);
  const hydratedRef = useRef(false);
  const restoredRef = useRef<PersistedStudioState | null>(null);
  const [saving, setSaving] = useState(false);
  const photoCopy = getPhotoWallCopy(locale);
  const upsellCopy = getUpsellCopy(locale);
  const [newDraftNonce, setNewDraftNonce] = useState(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [checkoutBanner, setCheckoutBanner] = useState<string | null>(
    checkoutState === "cancelled" ? "Checkout was cancelled. Your draft remains saved." : null,
  );

  useEffect(() => {
    let active = true;
    const persisted = !initialTemplateSlug ? loadPersistedStudioState() : null;
    restoredRef.current = persisted;
    void Promise.resolve().then(() => {
      if (!active) return;
      if (persisted) {
        setDraft(persisted.draft);
        setTab(persisted.tab);
        setEditorStep(persisted.editorStep);
        setDirty(persisted.dirty);
        dirtyRef.current = persisted.dirty;
      }
      hydratedRef.current = true;
    });
    return () => { active = false; };
  }, [initialTemplateSlug]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    savePersistedStudioState({ version: 1, savedAt: Date.now(), draft, tab, editorStep, dirty });
  }, [draft, tab, editorStep, dirty]);

  const handleDraftEdit = useCallback((next: StudioDraftState) => {
    setDraft(next);
    setDirty(true);
    dirtyRef.current = true;
  }, []);

  const loadStudio = useCallback(async (selectInvitationId?: string | null) => {
    const r = await fetch("/api/studio/invitations");
    const json = (await r.json()) as { success?: boolean; data?: StudioApiPayload };
    if (!json.success || !json.data) return;
    setInvitations(json.data.invitations);
    setPassByInvitationId(json.data.passByInvitationId ?? {});
    setAddonsByInvitationId(json.data.addonsByInvitationId ?? {});
    setAvailablePasses(json.data.availablePasses ?? []);
    setIsAdminOrDev(Boolean(json.data.isAdminOrDev));

    if (selectInvitationId) {
      const target = json.data.invitations.find((i) => i.id === selectInvitationId);
      if (target) {
        setDraft(recordToDraftState(target));
        setDirty(false);
        dirtyRef.current = false;
        restoredRef.current = null;
      }
      return;
    }

    const restored = restoredRef.current;
    if (restored && (restored.dirty || dirtyRef.current)) {
      if (restored.draft.id === null) return;
      const srv = json.data.invitations.find((i) => i.id === restored.draft.id);
      if (srv && restored.savedAt > Date.parse(srv.updatedAt)) return;
      if (srv) {
        setDraft(recordToDraftState(srv));
        setDirty(false);
        dirtyRef.current = false;
        restoredRef.current = null;
      }
      return;
    }

    if (restored && !restored.dirty) {
      const srv = restored.draft.id ? json.data.invitations.find((i) => i.id === restored.draft.id) : json.data.invitations[0];
      if (srv) setDraft(recordToDraftState(srv));
      return;
    }

    if (!initialTemplateSlug && json.data.invitations[0]) {
      setDraft(recordToDraftState(json.data.invitations[0]));
    }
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
      setDirty(false);
      dirtyRef.current = false;
      restoredRef.current = null;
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
      setDirty(false);
      dirtyRef.current = false;
      restoredRef.current = null;
      setEditorStep(1);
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
  const navItems = [
    { id: "editor" as const, label: copy.tabEditor },
    { id: "rsvps" as const, label: copy.tabRsvps },
    { id: "photos" as const, label: photoCopy.studioTabLabel },
    { id: "extras" as const, label: upsellCopy.studioExtras.tabLabel },
  ].map((item) => ({
    ...item,
    shortLabel: item.label.split(/\s*[&·]\s*/)[0]?.trim() || item.label,
  }));

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-24 md:pb-0">
      {checkoutBanner && (
        <div className="rounded-2xl border border-[var(--accent)]/45 bg-[var(--accent)]/12 px-5 py-3 text-xs font-semibold text-[var(--ink)]">
          {checkoutBanner}
        </div>
      )}

      <SpotlightCard coreClassName="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                <SparkGlyph className="h-2.5 w-2.5 text-[var(--accent)]" />
                {userName}
              </p>
              {dirty && (
                <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[var(--accent)]">
                  Saved on device
                </span>
              )}
            </div>
            <h1 className="font-editorial mt-1.5 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">{copy.title}</h1>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">{copy.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {invitations.length > 0 && (
              <select
                value={draft.id ?? ""}
                onChange={(e) => {
                  const found = invitations.find((i) => i.id === e.target.value);
                  if (found) {
                    setDraft(recordToDraftState(found));
                    setDirty(false);
                    dirtyRef.current = false;
                    restoredRef.current = null;
                  }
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
                setDirty(false);
                dirtyRef.current = false;
                restoredRef.current = null;
                setEditorStep(1);
                setNewDraftNonce((n) => n + 1);
                setTab("editor");
              }}
              className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              {copy.newInvite}
            </button>
            <StudioNavTabs activeTab={tab} items={navItems} onSelect={setTab} />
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
                step={editorStep}
                hasUserEdits={dirty}
                activePassTier={activePassTier}
                availablePasses={availablePasses}
                isAdminOrDev={isAdminOrDev}
                canPublish={canPublishCurrent}
                canWhiteLabel={canWhiteLabelCurrent}
                saving={saving}
                statusMsg={statusMsg}
                copy={copy}
                onStepChange={setEditorStep}
                onChange={handleDraftEdit}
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
              onUpdateExtras={(patch) => {
                setDraft((prev) => ({ ...prev, extras: { ...prev.extras, ...patch } }));
                setDirty(true);
                dirtyRef.current = true;
              }}
              onSaveBeforeCheckout={() => saveDraftAndReturnId(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <StudioBottomNav activeTab={tab} items={navItems} onSelect={setTab} />
    </div>
  );
}
