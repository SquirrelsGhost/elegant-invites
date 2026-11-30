import type { Locale } from "@/lib/localeCatalog";
import type { GiftRegistryConfig, InvitationExtras, SubEventItem, VipGuestContextData } from "@/types/upsell.types";

export type EventCategory = "wedding" | "engagement" | "sunnet" | "kina" | "vip-soiree";

export type PricingTierId = "essential" | "signature" | "royal";

export type EnvelopeStyle = "wax-seal" | "ribbon" | "minimal";

export type OrnamentStyle =
  | "botanical"
  | "crest"
  | "arch"
  | "minimal"
  | "starburst"
  | "monogram"
  | "filigree"
  | "pearl";

export interface PricingTier {
  id: PricingTierId;
  name: string;
  priceEur: number;
  badge?: string;
  whiteLabel: boolean;
  photoLimit: number | "unlimited";
}

export interface InvitationScheduleItem {
  time: string;
  title: string;
  subtitle?: string;
}

export interface InvitationPalette {
  surface: string;
  ink: string;
  accent: string;
  border: string;
}

export interface InvitationPreviewData {
  hostsLine: string;
  monogram: string;
  headline: string;
  eventDateIso: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueCity: string;
  venueAddress: string;
  mapsUrl: string;
  dressCode: string;
  note: string;
  schedule: readonly InvitationScheduleItem[];
}

export interface InvitationTemplate {
  slug: string;
  name: string;
  category: EventCategory;
  recommendedTier: PricingTierId;
  palette: InvitationPalette;
  ornament: OrnamentStyle;
  waxColor: string;
  envelopeBg: string;
  typographyMood: string;
  tagline: Record<Locale, string>;
  preview: InvitationPreviewData;
}

export interface InviteExperienceData {
  slug: string;
  templateSlug: string;
  templateName: string;
  palette: InvitationPalette;
  ornament: OrnamentStyle;
  waxColor: string;
  envelopeBg: string;
  envelopeStyle: EnvelopeStyle;
  monogram: string;
  hostsLine: string;
  headline: string;
  eventDateIso: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueCity: string;
  venueAddress: string;
  mapsUrl: string;
  dressCode: string;
  note: string;
  schedule: InvitationScheduleItem[];
  locale: Locale;
  secondaryLocale: Locale | null;
  whiteLabel: boolean;
  photoLimit: number | "unlimited";
  isDemo: boolean;
  subEvents?: SubEventItem[];
  giftRegistry?: GiftRegistryConfig | null;
  seatingLookupEnabled?: boolean;
  extraLocales?: Locale[];
  vipGuest?: VipGuestContextData | null;
}

export interface GuestPhotoMeta {
  id: string;
  inviteSlug: string;
  guestName: string;
  caption: string | null;
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  imageUrl: string;
  createdAt: string;
}

export interface InvitationRecord {
  id: string;
  slug: string;
  ownerUserId: string;
  templateSlug: string;
  tier: PricingTierId;
  title: string;
  hostsLine: string;
  headline: string;
  eventDateIso: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueCity: string;
  venueAddress: string;
  mapsUrl: string;
  dressCode: string;
  hostNote: string;
  monogram: string;
  envelopeStyle: EnvelopeStyle;
  schedule: InvitationScheduleItem[];
  locale: Locale;
  secondaryLocale: Locale | null;
  published: boolean;
  whiteLabel: boolean;
  conciergeRequested: boolean;
  extras?: InvitationExtras;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInvitationInput {
  slug: string;
  templateSlug: string;
  tier?: PricingTierId;
  title: string;
  hostsLine: string;
  headline: string;
  eventDateIso: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueCity: string;
  venueAddress: string;
  mapsUrl: string;
  dressCode: string;
  hostNote: string;
  monogram: string;
  envelopeStyle: EnvelopeStyle;
  schedule: InvitationScheduleItem[];
  locale: Locale;
  secondaryLocale: Locale | null;
  published?: boolean;
  whiteLabel?: boolean;
  conciergeRequested?: boolean;
  extras?: InvitationExtras;
}

export type UpdateInvitationInput = Partial<CreateInvitationInput>;

export interface RsvpSubmission {
  id: string;
  inviteSlug: string;
  guestName: string;
  guestEmail: string | null;
  attending: boolean;
  partySize: number;
  dietaryNote: string | null;
  message: string | null;
  createdAt: string;
}

export interface RsvpSummary {
  totalResponses: number;
  attendingResponses: number;
  attendingGuests: number;
  declinedCount: number;
}
