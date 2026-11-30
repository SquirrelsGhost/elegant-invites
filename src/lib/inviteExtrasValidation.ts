import type { Locale } from "@/lib/localeCatalog";
import { normalizeLocale } from "@/lib/seoLocales";
import { normalizeAddonIds } from "@/lib/upsellCatalog";
import { cleanMapsUrl, cleanTextField } from "@/lib/inviteValidation";
import { sanitizeSlug } from "@/lib/inviteUtils";
import type {
  GiftRegistryConfig,
  GuestListEntry,
  InvitationExtras,
  SubEventItem,
} from "@/types/upsell.types";

function cleanHttpsUrl(raw: unknown): string {
  const cleaned = cleanTextField(raw, 300);
  return cleaned.startsWith("https://") ? cleaned : "";
}

function cleanSubEvents(raw: unknown): SubEventItem[] {
  if (!Array.isArray(raw)) return [];
  const out: SubEventItem[] = [];
  for (const item of raw.slice(0, 4)) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const label = cleanTextField(obj.label, 60);
    if (!label) continue;
    out.push({
      id: sanitizeSlug(cleanTextField(obj.id, 30) || label) || `evt-${out.length + 1}`,
      label,
      dateLabel: cleanTextField(obj.dateLabel, 60),
      timeLabel: cleanTextField(obj.timeLabel, 40),
      venueName: cleanTextField(obj.venueName, 90),
      venueCity: cleanTextField(obj.venueCity, 60),
      venueAddress: cleanTextField(obj.venueAddress, 140),
      mapsUrl: cleanMapsUrl(obj.mapsUrl),
      dressCode: cleanTextField(obj.dressCode, 80),
    });
  }
  return out;
}

function cleanGiftRegistry(raw: unknown): GiftRegistryConfig | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const obj = raw as Record<string, unknown>;
  const rawIban = cleanTextField(obj.iban, 42).toUpperCase().replace(/[^A-Z0-9 ]/g, "");
  return {
    enabled: obj.enabled === true,
    title: cleanTextField(obj.title, 80),
    message: cleanTextField(obj.message, 280),
    iban: rawIban,
    accountHolder: cleanTextField(obj.accountHolder, 90),
    paypalUrl: cleanHttpsUrl(obj.paypalUrl),
    wishlistUrl: cleanHttpsUrl(obj.wishlistUrl),
  };
}

function cleanGuestList(raw: unknown): GuestListEntry[] {
  if (!Array.isArray(raw)) return [];
  const out: GuestListEntry[] = [];
  const seen = new Set<string>();
  for (const item of raw.slice(0, 500)) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const name = cleanTextField(obj.name, 80);
    if (!name) continue;
    const baseCode = sanitizeSlug(cleanTextField(obj.code, 40) || name).slice(0, 36) || `guest-${out.length + 1}`;
    let code = baseCode;
    let idx = 2;
    while (seen.has(code)) {
      code = `${baseCode.slice(0, 32)}-${idx++}`;
    }
    seen.add(code);
    const rawMax = typeof obj.maxGuests === "number" ? Math.trunc(obj.maxGuests) : 2;
    const maxGuests = Math.min(12, Math.max(1, Number.isFinite(rawMax) ? rawMax : 2));
    out.push({
      code,
      name,
      maxGuests,
      tableLabel: cleanTextField(obj.tableLabel, 40),
      vipNote: cleanTextField(obj.vipNote, 160),
    });
  }
  return out;
}

function cleanExtraLocales(raw: unknown): Locale[] {
  if (!Array.isArray(raw)) return [];
  const out: Locale[] = [];
  const seen = new Set<Locale>();
  for (const item of raw.slice(0, 4)) {
    if (typeof item !== "string") continue;
    const loc = normalizeLocale(item);
    if (loc && !seen.has(loc)) {
      seen.add(loc);
      out.push(loc);
    }
  }
  return out;
}

function cleanCustomDomain(raw: unknown): string {
  const cleaned = cleanTextField(raw, 100).toLowerCase().replace(/^https?:\/\//, "").split("/")[0] ?? "";
  return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z]{2,})+$/.test(cleaned) ? cleaned : "";
}

export function cleanInvitationExtras(raw: unknown): InvitationExtras {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const obj = raw as Record<string, unknown>;
  const extras: InvitationExtras = {};
  if (Array.isArray(obj.enabledAddons)) extras.enabledAddons = normalizeAddonIds(obj.enabledAddons);
  if (Array.isArray(obj.subEvents)) extras.subEvents = cleanSubEvents(obj.subEvents);
  const gift = cleanGiftRegistry(obj.giftRegistry);
  if (gift) extras.giftRegistry = gift;
  if (typeof obj.seatingLookupEnabled === "boolean") extras.seatingLookupEnabled = obj.seatingLookupEnabled;
  if (Array.isArray(obj.guestList)) extras.guestList = cleanGuestList(obj.guestList);
  if (Array.isArray(obj.extraLocales)) extras.extraLocales = cleanExtraLocales(obj.extraLocales);
  if (typeof obj.customDomain === "string") extras.customDomain = cleanCustomDomain(obj.customDomain);
  if (typeof obj.thankYouNote === "string") extras.thankYouNote = cleanTextField(obj.thankYouNote, 400);
  if (typeof obj.archiveYears === "number" && Number.isFinite(obj.archiveYears)) {
    extras.archiveYears = Math.min(10, Math.max(1, Math.trunc(obj.archiveYears)));
  }
  if (typeof obj.postEventEmailSentAt === "string") {
    extras.postEventEmailSentAt = cleanTextField(obj.postEventEmailSentAt, 40);
  }
  return extras;
}
