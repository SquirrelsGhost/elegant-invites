import { getPricingTier } from "@/lib/constants";
import { LOCALE_META, buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import { AGENCY_ROYAL_PACK, getAddonById, getBespokePackageById, normalizeAddonIds } from "@/lib/upsellCatalog";
import { computeTierUpgradeDeltaEur } from "@/services/billing/eventPassDbMapper";
import { EN_UPSELL_COPY } from "@/translations/upsellCopy";
import type { PricingTierId } from "@/types/invite.types";
import type { AddonId, CheckoutMode } from "@/types/upsell.types";

export interface StripeSessionResponse {
  id?: string;
  url?: string;
  status?: string;
  payment_status?: string;
  amount_total?: number;
  customer_email?: string | null;
  customer_details?: { email?: string | null } | null;
  payment_intent?: string | { id?: string } | null;
  invoice?: string | { id?: string; hosted_invoice_url?: string | null } | null;
  metadata?: Record<string, string>;
  error?: { message?: string };
}

export function isStripeConfigured(): boolean {
  const key = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  return key.startsWith("sk_live_") || key.startsWith("sk_test_") || key.startsWith("rk_");
}

function appendAddonLineItems(form: URLSearchParams, startIdx: number, addons: readonly AddonId[]): void {
  addons.forEach((addonId, offset) => {
    const def = getAddonById(addonId);
    if (!def) return;
    const copy = EN_UPSELL_COPY.addons[def.id];
    const idx = startIdx + offset;
    form.set(`line_items[${idx}][quantity]`, "1");
    form.set(`line_items[${idx}][price_data][currency]`, "eur");
    form.set(`line_items[${idx}][price_data][unit_amount]`, String(Math.round(def.priceEur * 100)));
    form.set(`line_items[${idx}][price_data][product_data][name]`, `Add-On: ${copy.name}`);
    form.set(`line_items[${idx}][price_data][product_data][description]`, copy.desc);
  });
}

export async function createInviteCheckoutSession(params: {
  checkoutMode?: CheckoutMode;
  tierId?: string;
  addons?: readonly AddonId[];
  bespokePackageId?: string;
  requestId?: string;
  templateSlug?: string;
  invitationId?: string;
  origin: string;
  locale: Locale;
  userId?: string;
  customerEmail?: string;
  upgradeFromOrderId?: string;
  upgradeFromTier?: PricingTierId;
}): Promise<{ ok: true; url: string } | { ok: false; error: string; status: number }> {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey || !isStripeConfigured()) {
    return { ok: false, error: "Stripe checkout is not configured yet.", status: 503 };
  }

  const mode: CheckoutMode = params.checkoutMode ?? "pass";
  const addons = normalizeAddonIds(params.addons ?? []);
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("allow_promotion_codes", "true");
  form.set("customer_creation", "always");
  form.set("billing_address_collection", "auto");
  form.set("invoice_creation[enabled]", "true");
  form.set("locale", LOCALE_META[params.locale].stripeLocale);
  form.set("metadata[project]", "elegant-invites");
  form.set("metadata[checkout_mode]", mode);
  form.set("metadata[waive_withdrawal]", "true");
  form.set(
    "custom_text[submit][message]",
    params.locale === "DE"
      ? "Endpreis in EUR (0,00 € Versand). Digitale Freischaltung erfolgt sofort nach Zahlung gemäß bestätigtem Widerrufsverzicht (§ 356 Abs. 5 BGB)."
      : "Final price in EUR (€0.00 shipping). Digital Studio access activates immediately upon payment as confirmed (§ 356(5) BGB).",
  );
  if (params.templateSlug) form.set("metadata[templateSlug]", params.templateSlug);
  if (params.invitationId) form.set("metadata[invitationId]", params.invitationId);
  if (params.userId) form.set("metadata[user_id]", params.userId);
  if (params.customerEmail) form.set("customer_email", params.customerEmail);

  if (mode === "agency_pack") {
    form.set("metadata[tier]", "royal");
    form.set("line_items[0][quantity]", "1");
    form.set("line_items[0][price_data][currency]", "eur");
    form.set("line_items[0][price_data][unit_amount]", String(AGENCY_ROYAL_PACK.priceEur * 100));
    form.set("line_items[0][price_data][product_data][name]", "Elegant Invites — Partner 10× Royal White-Label Pack");
    form.set("line_items[0][price_data][product_data][description]", "10 unassigned Royal White-Label passes with unlimited guest photo walls.");
  } else if (mode === "bespoke_package") {
    const pkg = getBespokePackageById(params.bespokePackageId);
    if (!pkg || !pkg.instantCheckout) {
      return { ok: false, error: "Selected bespoke package requires a custom quote.", status: 400 };
    }
    const pkgCopy = EN_UPSELL_COPY.bespoke.packages[pkg.id];
    form.set("metadata[tier]", "royal");
    form.set("metadata[bespoke_package]", pkg.id);
    if (params.requestId) form.set("metadata[request_id]", params.requestId);
    form.set("line_items[0][quantity]", "1");
    form.set("line_items[0][price_data][currency]", "eur");
    form.set("line_items[0][price_data][unit_amount]", String(pkg.priceEur * 100));
    form.set("line_items[0][price_data][product_data][name]", `Elegant Invites — ${pkgCopy.name}`);
    form.set("line_items[0][price_data][product_data][description]", pkgCopy.tagline);
  } else if (mode === "addons_only") {
    if (addons.length === 0) return { ok: false, error: "Select at least one add-on.", status: 400 };
    form.set("metadata[tier]", "essential");
    form.set("metadata[addons]", addons.join(","));
    appendAddonLineItems(form, 0, addons);
  } else {
    const tier = getPricingTier(params.tierId);
    if (!tier) return { ok: false, error: "Unknown pricing tier.", status: 400 };
    let amountEur = tier.priceEur;
    let productName = `Elegant Invites — ${tier.name} Pass`;
    if (params.upgradeFromOrderId && params.upgradeFromTier) {
      const delta = computeTierUpgradeDeltaEur(params.upgradeFromTier, tier.id);
      if (!delta) return { ok: false, error: "Target pass must be higher than current pass.", status: 400 };
      amountEur = delta;
      productName = `Elegant Invites — Upgrade to ${tier.name} Pass`;
      form.set("metadata[upgrade_from_order_id]", params.upgradeFromOrderId);
      form.set("metadata[upgrade_from_tier]", params.upgradeFromTier);
    }
    form.set("metadata[tier]", tier.id);
    if (addons.length > 0) form.set("metadata[addons]", addons.join(","));
    form.set("line_items[0][quantity]", "1");
    form.set("line_items[0][price_data][currency]", "eur");
    form.set("line_items[0][price_data][unit_amount]", String(Math.round(amountEur * 100)));
    form.set("line_items[0][price_data][product_data][name]", productName);
    form.set(
      "line_items[0][price_data][product_data][description]",
      tier.whiteLabel
        ? "Digital luxury invitation pass with unlimited photo wall and white-label option."
        : "Digital luxury invitation pass with interactive RSVP and instant link sharing.",
    );
    appendAddonLineItems(form, 1, addons);
  }

  const successPath = params.userId
    ? `${buildLocalizedPath("/studio", params.locale)}?checkout=success&session_id={CHECKOUT_SESSION_ID}`
    : `${buildLocalizedPath("/login", params.locale)}?mode=register&checkout=success&session_id={CHECKOUT_SESSION_ID}`;
  form.set("success_url", `${params.origin}${successPath}`);
  form.set("cancel_url", `${params.origin}${buildLocalizedPath("/pricing", params.locale)}?checkout=cancelled`);

  try {
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${secretKey}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const payload = (await res.json().catch(() => null)) as StripeSessionResponse | null;
    if (!res.ok || !payload?.url) {
      console.error("[StripeCheckoutService] Session error:", res.status, payload?.error?.message);
      return { ok: false, error: "Stripe checkout session creation failed.", status: 502 };
    }
    return { ok: true, url: payload.url };
  } catch (error) {
    console.error("[StripeCheckoutService] Fetch failed:", error);
    return { ok: false, error: "Checkout service temporarily unavailable.", status: 502 };
  }
}

export async function retrieveStripeCheckoutSession(sessionId: string): Promise<StripeSessionResponse | null> {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey || !isStripeConfigured()) return null;
  try {
    const url = `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=invoice&expand[]=payment_intent`;
    const res = await fetch(url, {
      method: "GET",
      headers: { Authorization: `Bearer ${secretKey}` },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return null;
    return (await res.json().catch(() => null)) as StripeSessionResponse | null;
  } catch (error) {
    console.error("[StripeCheckoutService] Retrieve failed:", error);
    return null;
  }
}

export async function retrieveStripeInvoiceUrl(invoiceId: string): Promise<string | null> {
  const clean = invoiceId.trim();
  if (!/^in_[a-zA-Z0-9]+$/.test(clean)) return null;
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey || !isStripeConfigured()) return null;
  try {
    const res = await fetch(`https://api.stripe.com/v1/invoices/${encodeURIComponent(clean)}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${secretKey}` },
      cache: "no-store",
      signal: AbortSignal.timeout(6_000),
    });
    if (!res.ok) return null;
    const inv = (await res.json().catch(() => null)) as { hosted_invoice_url?: string | null } | null;
    return typeof inv?.hosted_invoice_url === "string" && inv.hosted_invoice_url.startsWith("https://")
      ? inv.hosted_invoice_url
      : null;
  } catch {
    return null;
  }
}
