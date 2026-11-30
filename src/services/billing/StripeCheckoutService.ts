import { getPricingTier } from "@/lib/constants";
import { computeTierUpgradeDeltaEur } from "@/services/billing/eventPassDbMapper";
import { LOCALE_META, buildLocalizedPath, type Locale } from "@/lib/seoLocales";
import type { PricingTierId } from "@/types/invite.types";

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

export async function createInviteCheckoutSession(params: {
  tierId: string;
  templateSlug?: string;
  invitationId?: string;
  origin: string;
  locale: Locale;
  userId?: string;
  customerEmail?: string;
  upgradeFromOrderId?: string;
  upgradeFromTier?: PricingTierId;
}): Promise<{ ok: true; url: string } | { ok: false; error: string; status: number }> {
  const tier = getPricingTier(params.tierId);
  if (!tier) return { ok: false, error: "Unknown pricing tier.", status: 400 };

  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey || !isStripeConfigured()) {
    return { ok: false, error: "Stripe checkout is not configured yet.", status: 503 };
  }

  let amountEur = tier.priceEur;
  let productName = `Elegant Invites — ${tier.name} Pass`;
  if (params.upgradeFromOrderId && params.upgradeFromTier) {
    const delta = computeTierUpgradeDeltaEur(params.upgradeFromTier, tier.id);
    if (!delta) return { ok: false, error: "Target pass must be higher than current pass.", status: 400 };
    amountEur = delta;
    productName = `Elegant Invites — Upgrade to ${tier.name} Pass`;
  }

  const successPath = params.userId
    ? `${buildLocalizedPath("/studio", params.locale)}?checkout=success&session_id={CHECKOUT_SESSION_ID}`
    : `${buildLocalizedPath("/login", params.locale)}?mode=register&checkout=success&session_id={CHECKOUT_SESSION_ID}`;

  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("allow_promotion_codes", "true");
  form.set("customer_creation", "always");
  form.set("billing_address_collection", "auto");
  form.set("invoice_creation[enabled]", "true");
  form.set("success_url", `${params.origin}${successPath}`);
  form.set("cancel_url", `${params.origin}${buildLocalizedPath("/pricing", params.locale)}?checkout=cancelled`);
  form.set("locale", LOCALE_META[params.locale].stripeLocale);
  form.set("metadata[project]", "elegant-invites");
  form.set("metadata[tier]", tier.id);
  if (params.templateSlug) form.set("metadata[templateSlug]", params.templateSlug);
  if (params.invitationId) form.set("metadata[invitationId]", params.invitationId);
  if (params.userId) form.set("metadata[user_id]", params.userId);
  if (params.upgradeFromOrderId) form.set("metadata[upgrade_from_order_id]", params.upgradeFromOrderId);
  if (params.upgradeFromTier) form.set("metadata[upgrade_from_tier]", params.upgradeFromTier);
  if (params.customerEmail) form.set("customer_email", params.customerEmail);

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
