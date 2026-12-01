import type { StudioDraftState } from "@/components/studio/studioDraftHelper";

export type StudioWorkspaceTab = "editor" | "rsvps" | "photos" | "extras";
export type StudioEditorStep = 1 | 2 | 3;

export interface PersistedStudioState {
  version: 1;
  savedAt: number;
  draft: StudioDraftState;
  tab: StudioWorkspaceTab;
  editorStep: StudioEditorStep;
  dirty: boolean;
}

const STORAGE_KEY = "ei:studio:state:v1";
const VALID_TABS = new Set<StudioWorkspaceTab>(["editor", "rsvps", "photos", "extras"]);

function isValidDraft(raw: unknown): raw is StudioDraftState {
  if (!raw || typeof raw !== "object") return false;
  const obj = raw as Record<string, unknown>;
  return (
    typeof obj.slug === "string" &&
    typeof obj.templateSlug === "string" &&
    typeof obj.hostsLine === "string" &&
    typeof obj.venueName === "string" &&
    typeof obj.dateLabel === "string" &&
    Array.isArray(obj.schedule)
  );
}

/**
 * Loads the persisted Studio draft & active workspace UI state from `localStorage`.
 * Returns `null` on SSR, invalid payloads, or restricted storage contexts.
 */
export function loadPersistedStudioState(): PersistedStudioState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (
      parsed.version !== 1 ||
      typeof parsed.savedAt !== "number" ||
      typeof parsed.dirty !== "boolean" ||
      !VALID_TABS.has(parsed.tab as StudioWorkspaceTab) ||
      (parsed.editorStep !== 1 && parsed.editorStep !== 2 && parsed.editorStep !== 3) ||
      !isValidDraft(parsed.draft)
    ) {
      return null;
    }
    return {
      version: 1,
      savedAt: parsed.savedAt,
      draft: parsed.draft,
      tab: parsed.tab as StudioWorkspaceTab,
      editorStep: parsed.editorStep,
      dirty: parsed.dirty,
    };
  } catch {
    return null;
  }
}

/**
 * Persists the active Studio draft and tab/step state locally on the host's device.
 */
export function savePersistedStudioState(state: PersistedStudioState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-browsing write blocks
  }
}

/**
 * Clears any locally cached Studio draft state from `localStorage`.
 */
export function clearPersistedStudioState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
