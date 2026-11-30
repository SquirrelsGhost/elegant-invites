import type { Locale } from "@/lib/localeCatalog";

export type AddonId =
  | "multi-event"
  | "whatsapp-video"
  | "print-suite"
  | "seating-vip"
  | "gift-registry"
  | "extra-languages"
  | "custom-domain"
  | "done-for-you"
  | "express-6h"
  | "forever-archive";

export type BespokePackageId =
  | "done-for-you-setup"
  | "custom-motion-video"
  | "bespoke-design"
  | "vip-concierge"
  | "partner-agency"
  | "custom-domain";

export type CustomRequestStatus = "new" | "contacted" | "quoted" | "paid" | "completed" | "archived";

export type CheckoutMode = "pass" | "addons_only" | "agency_pack" | "bespoke_package";

export type OrderKind = "pass" | "addon" | "agency_pack" | "bespoke";

export interface AddonDefinition {
  id: AddonId;
  priceEur: number;
  popular?: boolean;
  requiresFulfillment?: boolean;
}

export interface BespokePackageDefinition {
  id: Exclude<BespokePackageId, "partner-agency" | "custom-domain">;
  priceEur: number;
  startingFrom: boolean;
  instantCheckout: boolean;
  featured?: boolean;
}

export interface AgencyPackDefinition {
  id: "agency-10-pack";
  credits: number;
  priceEur: number;
  regularPriceEur: number;
}

export interface SubEventItem {
  id: string;
  label: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueCity: string;
  venueAddress: string;
  mapsUrl: string;
  dressCode: string;
}

export interface GiftRegistryConfig {
  enabled: boolean;
  title: string;
  message: string;
  iban: string;
  accountHolder: string;
  paypalUrl: string;
  wishlistUrl: string;
}

export interface GuestListEntry {
  code: string;
  name: string;
  maxGuests: number;
  tableLabel: string;
  vipNote: string;
}

export interface VipGuestContextData {
  code: string;
  name: string;
  maxGuests: number;
  tableLabel: string;
  vipNote: string;
}

export interface InvitationExtras {
  enabledAddons?: AddonId[];
  subEvents?: SubEventItem[];
  giftRegistry?: GiftRegistryConfig;
  seatingLookupEnabled?: boolean;
  guestList?: GuestListEntry[];
  extraLocales?: Locale[];
  customDomain?: string;
  thankYouNote?: string;
  archiveYears?: number;
  postEventEmailSentAt?: string;
}

export interface CustomRequestRecord {
  id: string;
  userId: string | null;
  invitationId: string | null;
  packageId: BespokePackageId;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: number | null;
  budgetEur: number | null;
  desiredDomain: string;
  details: string;
  locale: Locale;
  status: CustomRequestStatus;
  stripeOrderId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCustomRequestInput {
  userId: string | null;
  invitationId: string | null;
  packageId: BespokePackageId;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: number | null;
  budgetEur: number | null;
  desiredDomain: string;
  details: string;
  locale: Locale;
  status?: CustomRequestStatus;
  stripeOrderId?: string | null;
}
