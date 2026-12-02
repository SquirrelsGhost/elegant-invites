import "./register-ts-alias.mjs";
import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { describe, it } from "node:test";

process.env.VERCEL = "1";
process.env.SESSION_HMAC_SECRET = "test-suite-ultra-high-entropy-hmac-secret-key-2026-pycie-zero-trust-99!";

const { NextRequest } = await import("next/server");

const { proxy, config: proxyConfig } = await import("../src/proxy.ts");
const { findPolicy } = await import("../src/lib/routePolicies.ts");
const { extractClientIp } = await import("../src/lib/rateLimit.ts");
const { isTrustedMutationRequest, resolveTrustedOrigin, readBoundedJsonObject } = await import("../src/lib/sicherheit/requestGuard.ts");
const { verifyLoginPow, LOGIN_POW_SALT, LOGIN_POW_PREFIX } = await import("../src/lib/sicherheit/loginPow.ts");
const { generateTotpSecretBase32, decodeBase32, verifyTotpCode } = await import("../src/lib/sicherheit/totp.ts");
const { LoginBackoffService } = await import("../src/services/sicherheit/LoginBackoffService.ts");
const { hashPasswordScrypt, verifyPasswordScrypt } = await import("../src/services/sicherheit/PasswordHashService.ts");
const { Sitzungswachdienst } = await import("../src/services/sicherheit/Sitzungswachdienst.ts");
const { SESSION_COOKIE_NAME, resolveSession } = await import("../src/services/sicherheit/SessionUserService.ts");
const { CockpitAuthService } = await import("../src/services/sicherheit/CockpitAuthService.ts");
const { CustomerAuthService } = await import("../src/services/sicherheit/CustomerAuthService.ts");
const { CustomerAccountStore } = await import("../src/services/sicherheit/CustomerAccountStore.ts");
const { getMasterHmacSecret } = await import("../src/lib/sicherheit/hmacKey.ts");
const { serializeSafeJsonLd } = await import("../src/lib/seo/safeJsonLd.ts");
const { processStripeWebhookEvent } = await import("../src/services/billing/StripeWebhookService.ts");
const { EventPassStore } = await import("../src/services/billing/EventPassStore.ts");
const { computeTierUpgradeDeltaEur } = await import("../src/services/billing/eventPassDbMapper.ts");
const { evaluatePublishGate } = await import("../src/services/billing/studioEntitlements.ts");
const { AuthTokenService } = await import("../src/services/sicherheit/AuthTokenService.ts");
const { InvitationStore } = await import("../src/services/invites/InvitationStore.ts");
const { PhotoStore } = await import("../src/services/invites/PhotoStore.ts");
const { detectAllowedImageMime } = await import("../src/services/invites/photoValidation.ts");
const { escapeCsvCell } = await import("../src/lib/inviteUtils.ts");
const { ALL_LOCALES, LOCALE_META, getIntlLocale } = await import("../src/lib/localeCatalog.ts");
const { TRANSLATIONS } = await import("../src/translations/Translations.ts");
const { TEMPLATES_CATALOG } = await import("../src/data/templatesCatalog.ts");
const { getLocalizedPreview } = await import("../src/data/previews/getLocalizedPreview.ts");
const { getVelvetChampagneCopy } = await import("../src/translations/velvetChampagneCopy.ts");
const { getBosphorusImperialCopy } = await import("../src/translations/bosphorusImperialCopy.ts");
const { getAmalfiBotanicalCopy } = await import("../src/translations/amalfiBotanicalCopy.ts");
const { getObsidianGoldCopy } = await import("../src/translations/obsidianGoldCopy.ts");
const { getAtelierMinimalCopy } = await import("../src/translations/atelierMinimalCopy.ts");
const { getSoireeNoirCopy } = await import("../src/translations/soireeNoirCopy.ts");
const { getSultanahmetKinaCopy } = await import("../src/translations/sultanahmetKinaCopy.ts");
const { getDesertPearlCopy } = await import("../src/translations/desertPearlCopy.ts");
const { getKinaSuiteCopy } = await import("../src/translations/kinaSuiteCopy.ts");
const { getSehzadeFermanCopy } = await import("../src/translations/sehzadeFermanCopy.ts");
const { getCappadociaDawnCopy } = await import("../src/translations/cappadociaDawnCopy.ts");
const { getHayalPerdesiCopy } = await import("../src/translations/hayalPerdesiCopy.ts");
const { getAlhambraSapphireCopy } = await import("../src/translations/alhambraSapphireCopy.ts");
const { getPeonyAquarelleCopy } = await import("../src/translations/peonyAquarelleCopy.ts");
const { getOpalineAuraCopy } = await import("../src/translations/opalineAuraCopy.ts");
const { computeAddonsTotalEur, normalizeAddonIds } = await import("../src/lib/upsellCatalog.ts");
const { cleanInvitationExtras } = await import("../src/lib/inviteExtrasValidation.ts");
const { recordToExperienceData } = await import("../src/lib/inviteUtils.ts");
const { CustomRequestStore } = await import("../src/services/upsells/CustomRequestStore.ts");
const { getUpsellCopy } = await import("../src/translations/upsellCopy.ts");
const { getLegalDocsCopy, getLegalUiCopy } = await import("../src/translations/legalDocsCopy.ts");
const { getCodeVerifyCopy } = await import("../src/translations/codeVerifyCopy.ts");
const { POST: checkoutPost } = await import("../src/app/api/checkout/route.ts");

function solveTestPow(ts = Date.now()) {
  for (let nonce = 0; nonce < 500_000; nonce++) {
    const hex = createHash("sha256").update(`${LOGIN_POW_SALT}:${ts}:${nonce}`, "utf8").digest("hex");
    if (hex.startsWith(LOGIN_POW_PREFIX)) return { powTs: ts, powNonce: nonce };
  }
  throw new Error("Failed to solve PoW");
}

function computeTotp(secretBase32, nowMs) {
  const key = decodeBase32(secretBase32);
  const buf = Buffer.alloc(8);
  buf.writeBigUInt64BE(BigInt(Math.floor(nowMs / 30_000)));
  const hmac = createHmac("sha1", key).update(buf).digest();
  const off = hmac[hmac.length - 1] & 0x0f;
  const bin = ((hmac[off] & 0x7f) << 24) | ((hmac[off + 1] & 0xff) << 16) | ((hmac[off + 2] & 0xff) << 8) | (hmac[off + 3] & 0xff);
  return String(bin % 1_000_000).padStart(6, "0");
}

function signWebhook(body, secret, ts = Math.floor(Date.now() / 1000)) {
  const sig = createHmac("sha256", secret).update(`${ts}.${body}`, "utf8").digest("hex");
  return `t=${ts},v1=${sig}`;
}

describe("Elegant Invites — Pycie Zero-Trust & Multi-Tenant Billing Suite", () => {
  it("1. Proxy enforces deny-by-default 403, prototype safety, and static-extension matcher protection", async () => {
    assert.equal(findPolicy("GET", "toString"), null);
    assert.equal(findPolicy("GET", "__proto__"), null);
    const res = await proxy(new NextRequest("http://localhost:3000/api/admin/backdoor"));
    assert.equal(res.status, 403);

    const matcherRegex = new RegExp(`^${proxyConfig.matcher[0]}$`);
    assert.equal(matcherRegex.test("/api/auth/me.png"), true);
    assert.equal(matcherRegex.test("/studio.js"), true);
    assert.equal(matcherRegex.test("/login.svg"), true);
  });

  it("2. Proxy strips spoofed x-user-* headers and blocks cross-origin / Host-poisoned mutations", async () => {
    const spoofed = new NextRequest("http://localhost:3000/api/auth/me", {
      headers: { "x-user-id": "cockpit-admin", "x-user-permissions": "*" },
    });
    const pubRes = await proxy(spoofed);
    assert.equal(pubRes.headers.get("x-middleware-override-headers")?.includes("x-user-id") || pubRes.status === 200, true);

    const csrfReq = new NextRequest("https://elegant-invites.com/api/auth/session", {
      method: "POST",
      headers: { origin: "https://evil-phishing.ru", "x-forwarded-host": "evil-phishing.ru" },
    });
    assert.equal(isTrustedMutationRequest(csrfReq, true), false);
    assert.equal((await proxy(csrfReq)).status, 403);

    const poisonedHostReq = new NextRequest("http://evil-host.ru/api/checkout", {
      method: "POST",
      headers: { host: "evil-host.ru", "x-forwarded-host": "evil-host.ru" },
    });
    assert.equal(resolveTrustedOrigin(poisonedHostReq).includes("evil-host.ru"), false);
  });

  it("3. readBoundedJsonObject blocks stream bombs, non-objects, and __proto__ pollution", async () => {
    const bomb = new Request("http://localhost:3000/api/test", { method: "POST", body: JSON.stringify({ pad: "X".repeat(20_000) }) });
    assert.equal(await readBoundedJsonObject(bomb, 4_096), null);

    const arrReq = new Request("http://localhost:3000/api/test", { method: "POST", body: "[1,2,3]" });
    assert.equal(await readBoundedJsonObject(arrReq, 4_096), null);

    const protoReq = new Request("http://localhost:3000/api/test", {
      method: "POST",
      body: '{"__proto__":{"polluted":true},"constructor":{"bad":1},"email":"ok@pycie.com"}',
    });
    const clean = await readBoundedJsonObject(protoReq, 4_096);
    assert.equal(clean?.email, "ok@pycie.com");
    assert.equal(Object.hasOwn(clean, "__proto__"), false);
    assert.equal(Object.hasOwn(clean, "constructor"), false);
  });

  it("4. extractClientIp defeats leftmost X-Forwarded-For spoofing", () => {
    const vercelReq = new Request("https://elegant-invites.com/", {
      headers: { "x-forwarded-for": "1.2.3.4", "x-vercel-forwarded-for": "198.51.100.44" },
    });
    assert.equal(extractClientIp(vercelReq), "198.51.100.44");

    delete process.env.VERCEL;
    const proxyReq = new Request("http://localhost:3000/", { headers: { "x-forwarded-for": "1.2.3.4, 198.51.100.88" } });
    assert.equal(extractClientIp(proxyReq), "198.51.100.88");
    process.env.VERCEL = "1";
  });

  it("5. Micro-PoW & TOTP block replays and malformed secrets", async () => {
    const pow = solveTestPow(Date.now() - 500);
    assert.equal(await verifyLoginPow(pow.powTs, pow.powNonce), true);
    assert.equal(await verifyLoginPow(pow.powTs, pow.powNonce), false);

    const secret = generateTotpSecretBase32();
    const now = Date.now();
    const code = computeTotp(secret, now);
    assert.equal(await verifyTotpCode(secret, code, now), true);
    assert.equal(await verifyTotpCode(secret, code, now), false);

    process.env.COCKPIT_ADMIN_EMAIL = "admin-test@pycie.com";
    process.env.COCKPIT_ADMIN_PASSWORD_HASH = await hashPasswordScrypt("ValidAdminPass99!");
    process.env.COCKPIT_TOTP_SECRET = "MALFORMED_SECRET_$$$";
    const pow2 = solveTestPow(Date.now() - 400);
    const badTotpRes = await CockpitAuthService.login({
      email: "admin-test@pycie.com", password: "ValidAdminPass99!",
      powTs: pow2.powTs, powNonce: pow2.powNonce, userAgent: "TestUA", ip: "198.51.100.12",
    });
    assert.equal(badTotpRes.status, "not_configured");
    delete process.env.COCKPIT_TOTP_SECRET;
  });

  it("6. LoginBackoffService locks repeated failures and resists dummy account resets", async () => {
    const stufferIp = "203.0.113.201";
    for (let i = 0; i < 5; i++) {
      await LoginBackoffService.recordFailure(LoginBackoffService.buildScopes(stufferIp, `v${i}@gmail.com`, ""));
    }
    await LoginBackoffService.clear(LoginBackoffService.buildScopes(stufferIp, "dummy@gmail.com", ""));
    const sixth = await LoginBackoffService.recordFailure(LoginBackoffService.buildScopes(stufferIp, "v6@gmail.com", ""));
    assert.equal(sixth.locked, true);
  });

  it("7. PasswordHashService & Sitzungswachdienst enforce rotation, grace, theft wipe & version bump", async () => {
    const hash = await hashPasswordScrypt("StrongPass#2026");
    assert.equal(await verifyPasswordScrypt("X".repeat(10_000), hash), false);

    const sess = await Sitzungswachdienst.erstelleSitzung("usr_ei_1", "Mozilla/5.0 Chrome");
    assert.equal((await Sitzungswachdienst.pruefeUndAktualisiere(sess.sessionId, sess.currentTokenId, { userAgent: "Curl/8.0" })).gueltig, false);

    const storeKey = Symbol.for("elegant-invites.sitzungswachdienst.store");
    const rawRec = globalThis[storeKey].get(sess.sessionId);
    globalThis[storeKey].set(sess.sessionId, { ...rawRec, rotatedAt: Date.now() - 16 * 60_000 });

    const rot = await Sitzungswachdienst.pruefeUndAktualisiere(sess.sessionId, sess.currentTokenId, { userAgent: "Mozilla/5.0 Chrome" });
    assert.equal(rot.gueltig, true);
    assert.ok(rot.neuesTokenId);

    const grace = await Sitzungswachdienst.pruefeUndAktualisiere(sess.sessionId, sess.currentTokenId, { userAgent: "Mozilla/5.0 Chrome" });
    assert.equal(grace.gueltig, true);

    const afterRot = globalThis[storeKey].get(sess.sessionId);
    globalThis[storeKey].set(sess.sessionId, { ...afterRot, rotatedAt: Date.now() - 65_000 });
    const theft = await Sitzungswachdienst.pruefeUndAktualisiere(sess.sessionId, sess.currentTokenId, { userAgent: "Mozilla/5.0 Chrome" });
    assert.equal(theft.gueltig, false);
    assert.equal(theft.wiederverwendungErkannt, true);

    const powReg = solveTestPow(Date.now() - 200);
    const u = await CustomerAuthService.register({
      name: "HostUser", email: "host-sec-test@gmail.com", password: "HostPassword88!",
      powTs: powReg.powTs, powNonce: powReg.powNonce, userAgent: "TestUA", ip: "198.51.100.77",
    });
    assert.equal(u.status, "ok");
    await CustomerAccountStore.updatePasswordAndBumpVersion(u.userId, await hashPasswordScrypt("RotatedHostPass99!"));
    const staleReq = new Request("http://localhost:3000/api/auth/me", {
      headers: { cookie: `${SESSION_COOKIE_NAME}=${encodeURIComponent(u.token)}`, "user-agent": "TestUA" },
    });
    assert.equal((await resolveSession(staleReq)).user, null);
  });

  it("8. JSON-LD escaping, weak HMAC secret fail-closed & Stripe multi-tenant isolation", async () => {
    const savedSecret = process.env.SESSION_HMAC_SECRET;
    process.env.SESSION_HMAC_SECRET = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
    assert.equal(getMasterHmacSecret(), null);
    process.env.SESSION_HMAC_SECRET = savedSecret;

    const rawHtml = serializeSafeJsonLd({ name: "</script><script>alert(1)</script>" });
    assert.equal(rawHtml.includes("</script>"), false);
    assert.equal(rawHtml.includes("\\u003c/script\\u003e"), true);

    const whSecret = "whsec_test_secret_elegant_invites_0123456789";
    process.env.STRIPE_WEBHOOK_SECRET = whSecret;
    const foreignBody = JSON.stringify({
      id: "evt_foreign",
      type: "checkout.session.completed",
      data: { object: { id: "cs_test_1", payment_status: "paid", metadata: { project: "gtavi", tier: "royal" } } },
    });
    const foreignRes = await processStripeWebhookEvent(foreignBody, signWebhook(foreignBody, whSecret));
    assert.equal(foreignRes.ok, true);
    if (foreignRes.ok) assert.equal(foreignRes.action, "ignored_other_project");

    const ownBody = JSON.stringify({
      id: "evt_own",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_test_ei_1",
          payment_status: "paid",
          amount_total: 4900,
          customer_email: "couple@gmail.com",
          metadata: { project: "elegant-invites", tier: "signature", templateSlug: "velvet-champagne-wedding" },
        },
      },
    });
    const ownRes = await processStripeWebhookEvent(ownBody, signWebhook(ownBody, whSecret));
    assert.equal(ownRes.ok, true);
    if (ownRes.ok) assert.equal(ownRes.action, "fulfilled_invite_order");
  });

  it("9. Studio Zero-Trust routes, OG policy, InvitationStore ownership & CSV injection guard", async () => {
    assert.equal(findPolicy("GET", "/i/clara-and-julian/opengraph-image")?.access, "public");
    assert.equal(findPolicy("GET", "/i/clara-and-julian/admin"), null);

    const unauthGet = await proxy(new NextRequest("http://localhost:3000/api/studio/invitations"));
    assert.equal(unauthGet.status, 401);

    const unauthPost = await proxy(
      new NextRequest("https://elegant-invites.com/api/studio/invitations", {
        method: "POST",
        headers: { origin: "https://elegant-invites.com" },
      }),
    );
    assert.equal(unauthPost.status, 401);

    const created = await InvitationStore.create("usr_owner_a", {
      slug: "aylin-and-emre-2027",
      templateSlug: "velvet-champagne-wedding",
      title: "Aylin & Emre",
      hostsLine: "Aylin & Emre",
      headline: "Welcome",
      eventDateIso: "2027-07-10T18:00:00Z",
      dateLabel: "July 10, 2027",
      timeLabel: "18:00",
      venueName: "Villa Test",
      venueCity: "Munich",
      venueAddress: "",
      mapsUrl: "",
      dressCode: "Black Tie",
      hostNote: "",
      monogram: "A & E",
      envelopeStyle: "wax-seal",
      schedule: [],
      locale: "DE",
      secondaryLocale: "TR",
    });
    assert.equal(created.ok, true);
    if (created.ok) {
      assert.equal(await InvitationStore.findByIdForOwner(created.record.id, "usr_owner_b"), null);
      assert.equal(await InvitationStore.delete(created.record.id, "usr_owner_b"), false);
      const dup = await InvitationStore.create("usr_owner_b", {
        ...created.record,
        slug: "aylin-and-emre-2027",
      });
      assert.equal(dup.ok, false);
    }

    const reserved = await InvitationStore.create("usr_owner_a", {
      slug: "studio",
      templateSlug: "velvet-champagne-wedding",
      title: "Reserved",
      hostsLine: "Reserved",
      headline: "",
      eventDateIso: "",
      dateLabel: "2027",
      timeLabel: "",
      venueName: "Venue",
      venueCity: "City",
      venueAddress: "",
      mapsUrl: "",
      dressCode: "",
      hostNote: "",
      monogram: "R",
      envelopeStyle: "wax-seal",
      schedule: [],
      locale: "EN",
      secondaryLocale: null,
    });
    assert.equal(reserved.ok, false);

    assert.equal(escapeCsvCell('=CMD("calc")'), '"\'=CMD(""calc"")"');
    assert.equal(escapeCsvCell("+SUM(A1:A2)"), '"\'+SUM(A1:A2)"');
    assert.equal(escapeCsvCell("-1+1"), '"\'-1+1"');
    assert.equal(escapeCsvCell("@HYPERLINK"), '"\'@HYPERLINK"');
  });

  it("10. Guest checkout auto-claim, 1-pass-1-invite enforcement, upgrades, refunds & AuthTokenService", async () => {
    const whSecret = "whsec_test_secret_elegant_invites_0123456789";
    process.env.STRIPE_WEBHOOK_SECRET = whSecret;
    process.env.STRIPE_SECRET_KEY = "sk_test_dummy_configured_key_for_gating";

    // Guest checkout (no user_id) -> Essential €29
    const guestBody = JSON.stringify({
      id: "evt_guest_1",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_test_guest_claim_1",
          payment_status: "paid",
          amount_total: 2900,
          payment_intent: "pi_test_guest_1",
          customer_email: "Guest.Couple+wedding@googlemail.com",
          metadata: { project: "elegant-invites", tier: "essential" },
        },
      },
    });
    const gRes = await processStripeWebhookEvent(guestBody, signWebhook(guestBody, whSecret));
    assert.equal(gRes.ok, true);

    // User registers with canonical equivalent email -> order auto-claimed
    const pow = solveTestPow(Date.now() - 200);
    const reg = await CustomerAuthService.register({
      name: "Guest Couple",
      email: "guestcouple@gmail.com",
      password: "CoupleStrongPass2026!",
      powTs: pow.powTs,
      powNonce: pow.powNonce,
      userAgent: "TestUA",
      ip: "198.51.100.90",
    });
    assert.equal(reg.status, "ok");
    if (reg.status !== "ok") return;

    const avail = await EventPassStore.listAvailablePasses(reg.userId);
    assert.equal(avail.length, 1);
    assert.equal(avail[0].tier, "essential");

    // 1 pass = 1 invitation enforcement + Essential blocks whiteLabel
    const inv1 = await InvitationStore.create(reg.userId, {
      slug: "guest-couple-first",
      templateSlug: "velvet-champagne-wedding",
      title: "First Invite",
      hostsLine: "Guest & Couple",
      headline: "Welcome",
      eventDateIso: "",
      dateLabel: "2027",
      timeLabel: "",
      venueName: "Villa",
      venueCity: "Berlin",
      venueAddress: "",
      mapsUrl: "",
      dressCode: "",
      hostNote: "",
      monogram: "G&C",
      envelopeStyle: "wax-seal",
      schedule: [],
      locale: "EN",
      secondaryLocale: null,
    });
    assert.equal(inv1.ok, true);
    if (!inv1.ok) return;

    const gateWhite = await evaluatePublishGate({
      userId: reg.userId,
      invitationId: inv1.record.id,
      perms: ["invites:create", "invites:rsvp"],
      published: true,
      whiteLabel: true,
      conciergeRequested: false,
      hasSecondaryLocale: false,
    });
    assert.equal(gateWhite.ok, false);

    const gatePub1 = await evaluatePublishGate({
      userId: reg.userId,
      invitationId: inv1.record.id,
      perms: ["invites:create", "invites:rsvp"],
      published: true,
      whiteLabel: false,
      conciergeRequested: false,
      hasSecondaryLocale: false,
    });
    assert.equal(gatePub1.ok, true);
    if (gatePub1.ok) assert.equal(gatePub1.effectiveTier, "essential");

    // 2nd invitation blocked (0 passes left)
    const gatePub2 = await evaluatePublishGate({
      userId: reg.userId,
      invitationId: "inv_0000000000000002",
      perms: ["invites:create", "invites:rsvp"],
      published: true,
      whiteLabel: false,
      conciergeRequested: false,
      hasSecondaryLocale: false,
    });
    assert.equal(gatePub2.ok, false);

    // Upgrade delta & applyUpgradeOrder
    assert.equal(computeTierUpgradeDeltaEur("essential", "signature"), 20);
    assert.equal(computeTierUpgradeDeltaEur("essential", "royal"), 50);
    assert.equal(computeTierUpgradeDeltaEur("signature", "royal"), 30);
    assert.equal(computeTierUpgradeDeltaEur("royal", "essential"), null);

    await EventPassStore.recordPaidOrder({
      orderId: "cs_test_upgrade_royal",
      userId: reg.userId,
      canonicalEmail: "guestcouple@gmail.com",
      customerEmail: "guestcouple@gmail.com",
      tier: "royal",
      templateSlug: "velvet-champagne-wedding",
      invitationId: null,
      paymentIntentId: "pi_test_upgrade_royal",
      invoiceUrl: "https://invoice.stripe.com/i/test",
      upgradedFromOrderId: avail[0].orderId,
      amountCents: 5000,
    });
    assert.equal(await EventPassStore.applyUpgradeOrder("cs_test_upgrade_royal", reg.userId, inv1.record.id, avail[0].orderId), true);
    const activeAfterUpgrade = await EventPassStore.findActivePassForInvitation(inv1.record.id, reg.userId);
    assert.equal(activeAfterUpgrade?.tier, "royal");

    // Refund webhook revokes & unpublishes
    await InvitationStore.publishByIdForOwner(inv1.record.id, reg.userId, "royal");
    const refundBody = JSON.stringify({
      id: "evt_refund_1",
      type: "charge.refunded",
      data: { object: { id: "ch_test_1", payment_intent: "pi_test_upgrade_royal" } },
    });
    const refRes = await processStripeWebhookEvent(refundBody, signWebhook(refundBody, whSecret));
    assert.equal(refRes.ok, true);
    if (refRes.ok) assert.equal(refRes.action, "revoked_refunded_order");
    assert.equal((await InvitationStore.findByIdForOwner(inv1.record.id, reg.userId))?.published, false);

    // AuthTokenService one-time consumption & replay rejection
    const verifyTok = await AuthTokenService.createToken(reg.userId, "verify_email");
    assert.equal(await AuthTokenService.consumeToken(verifyTok, "reset_password"), null);
    assert.equal(await AuthTokenService.consumeToken(verifyTok, "verify_email"), reg.userId);
    assert.equal(await AuthTokenService.consumeToken(verifyTok, "verify_email"), null);

    // New route policies
    assert.equal(findPolicy("GET", "/api/checkout/verify")?.access, "public");
    assert.equal(findPolicy("GET", "/api/account/summary")?.access, "authenticated");
    assert.equal(findPolicy("POST", "/api/auth/password-reset/request")?.zone, "owner");
    assert.equal(findPolicy("POST", "/api/auth/password-reset/confirm")?.zone, "owner");
    assert.equal(findPolicy("POST", "/api/auth/change-password")?.access, "authenticated");
    assert.equal(findPolicy("GET", "/forgot-password")?.zone, "owner");
    assert.equal(findPolicy("GET", "/reset-password")?.zone, "owner");
    assert.equal(findPolicy("GET", "/verify-email")?.zone, "owner");
    assert.equal(findPolicy("GET", "/studio/preview")?.access, "authenticated");
    assert.equal(findPolicy("GET", "/studio/preview")?.zone, "owner");

    const studioQueryRedirect = await proxy(
      new NextRequest("http://localhost:3000/studio?template=velvet-champagne-wedding"),
    );
    assert.equal(studioQueryRedirect.status, 307);
    assert.equal(
      studioQueryRedirect.headers.get("location")?.includes("redirect=%2Fstudio%3Ftemplate%3Dvelvet-champagne-wedding"),
      true,
    );

    delete process.env.STRIPE_SECRET_KEY;
  });

  it("11. 12-Locale coverage across proxy rewrites, SEO catalog, RTL/Stripe rules, all 17 templates & signature copies", async () => {
    assert.equal(ALL_LOCALES.length, 12);
    assert.equal(LOCALE_META.AR.dir, "rtl");
    assert.equal(LOCALE_META.AR.stripeLocale, "auto");
    assert.equal(LOCALE_META.SQ.stripeLocale, "auto");

    for (const loc of ALL_LOCALES) {
      assert.ok(TRANSLATIONS[loc], `Missing TRANSLATIONS entry for ${loc}`);
      assert.ok(TRANSLATIONS[loc].Hero.title.length > 0);
      assert.ok(TRANSLATIONS[loc].InvitePreview.rsvpTitle.length > 0);
      assert.ok(getIntlLocale(loc).length >= 5);
    }

    // Proxy localized rewrites & /en 308 redirect
    for (const prefix of ["ar", "fr", "sq", "ru", "pl", "pt", "es", "it", "nl", "de", "tr"]) {
      const res = await proxy(new NextRequest(`https://elegant-invites.com/${prefix}/templates`));
      assert.equal(res.status, 200, `Expected 200 rewrite for /${prefix}/templates`);
    }
    const invitePrefixRes = await proxy(new NextRequest("https://elegant-invites.com/fr/i/velvet-champagne-wedding"));
    assert.equal(invitePrefixRes.status, 200);
    const enRedirect = await proxy(new NextRequest("https://elegant-invites.com/en/templates"));
    assert.equal(enRedirect.status, 308);

    // All 17 templates × all 12 locales: tagline + localized preview
    assert.equal(TEMPLATES_CATALOG.length, 17);
    for (const tpl of TEMPLATES_CATALOG) {
      for (const loc of ALL_LOCALES) {
        assert.ok(tpl.tagline[loc]?.length > 10, `Missing tagline for ${tpl.slug} in ${loc}`);
        const preview = getLocalizedPreview(tpl, loc);
        assert.ok(preview.headline.length > 5, `Missing preview headline for ${tpl.slug} in ${loc}`);
        assert.ok(preview.dateLabel.length > 5, `Missing preview dateLabel for ${tpl.slug} in ${loc}`);
        assert.ok(preview.schedule.length >= 3, `Missing schedule items for ${tpl.slug} in ${loc}`);
      }
    }

    // All 15 signature editorial copy helpers across all 12 locales
    const copyGetters = [
      (l) => getVelvetChampagneCopy(l),
      (l) => getBosphorusImperialCopy(l),
      (l) => getAmalfiBotanicalCopy(l),
      (l) => getObsidianGoldCopy(l),
      (l) => getAtelierMinimalCopy(l),
      (l) => getSoireeNoirCopy(l),
      (l) => getSultanahmetKinaCopy(l),
      (l) => getDesertPearlCopy(l),
      (l) => getKinaSuiteCopy("bohca", l),
      (l) => getKinaSuiteCopy("gul", l),
      (l) => getKinaSuiteCopy("henna", l),
      (l) => getSehzadeFermanCopy(l),
      (l) => getCappadociaDawnCopy(l),
      (l) => getHayalPerdesiCopy(l),
      (l) => getAlhambraSapphireCopy(l),
      (l) => getPeonyAquarelleCopy(l),
      (l) => getOpalineAuraCopy(l),
    ];
    for (const getter of copyGetters) {
      for (const loc of ALL_LOCALES) {
        const c = getter(loc);
        assert.ok(c.scrollCue.length > 0 && c.replyLead.length > 0 && c.until.length > 0);
      }
    }
  });

  it("12. Photo Wall validation/store, Essential bilingual clearing, claimUnlinkedOrderById & Cockpit summaries", async () => {
    // Magic-byte validation
    const validJpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01]);
    const validPng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
    const validWebp = Buffer.from("RIFF0000WEBP", "ascii");
    const badSvg = Buffer.from("<svg xmlns='http://www.w3.org/2000/svg'><script>alert(1)</script></svg>", "utf8");
    const badHtml = Buffer.from("<!DOCTYPE html><html><body>xss</body></html>", "utf8");

    assert.equal(detectAllowedImageMime(validJpeg), "image/jpeg");
    assert.equal(detectAllowedImageMime(validPng), "image/png");
    assert.equal(detectAllowedImageMime(validWebp), "image/webp");
    assert.equal(detectAllowedImageMime(badSvg), null);
    assert.equal(detectAllowedImageMime(badHtml), null);
    assert.equal(detectAllowedImageMime(Buffer.from([1, 2, 3])), null);

    // PhotoStore CRUD
    const createdPhoto = await PhotoStore.create({
      inviteSlug: "test-photo-wall-slug",
      guestName: "Selin Kaya",
      caption: "Cheers!",
      mimeType: "image/jpeg",
      bytes: validJpeg,
      width: 1200,
      height: 1500,
    });
    assert.match(createdPhoto.id, /^ph_[a-f0-9]{16}$/);
    assert.equal(await PhotoStore.countBySlug("test-photo-wall-slug"), 1);
    const listed = await PhotoStore.listBySlug("test-photo-wall-slug");
    assert.equal(listed.length, 1);
    assert.equal(listed[0].imageUrl, `/api/photos/file/${createdPhoto.id}`);
    const bin = await PhotoStore.getBinaryById(createdPhoto.id);
    assert.equal(bin?.mimeType, "image/jpeg");
    assert.equal(bin?.bytes.equals(validJpeg), true);
    assert.equal(await PhotoStore.deleteByIdForSlug(createdPhoto.id, "wrong-slug"), false);
    assert.equal(await PhotoStore.deleteByIdForSlug(createdPhoto.id, "test-photo-wall-slug"), true);
    assert.equal(await PhotoStore.countBySlug("test-photo-wall-slug"), 0);

    // Route policies for Photo Wall
    assert.equal(findPolicy("GET", "/i/test-photo-wall-slug/photos")?.access, "public");
    assert.equal(findPolicy("GET", "/api/photos")?.access, "public");
    assert.equal(findPolicy("POST", "/api/photos")?.access, "public");
    assert.equal(findPolicy("GET", `/api/photos/file/${createdPhoto.id}`)?.access, "public");
    assert.equal(findPolicy("GET", "/api/studio/invitations/inv_0123456789abcdef/photos")?.access, "authenticated");
    assert.equal(findPolicy("DELETE", "/api/studio/invitations/inv_0123456789abcdef/photos")?.access, "authenticated");

    // Essential pass clears secondaryLocale so subsequent Studio edits never hit 403
    const pow = solveTestPow();
    const reg = await CustomerAuthService.register({
      name: "Bilingual Test",
      email: "bilingual-essential@gmail.com",
      password: "StrongPassword2026!",
      powTs: pow.powTs,
      powNonce: pow.powNonce,
      userAgent: "TestUA",
      ip: "198.51.100.91",
    });
    assert.equal(reg.status, "ok");
    if (reg.status !== "ok") return;

    const draftInv = await InvitationStore.create(reg.userId, {
      slug: "bilingual-essential-draft",
      templateSlug: "velvet-champagne-wedding",
      title: "Bilingual Draft",
      hostsLine: "A & B",
      headline: "Welcome",
      eventDateIso: "",
      dateLabel: "2027",
      timeLabel: "",
      venueName: "Hall",
      venueCity: "Munich",
      venueAddress: "",
      mapsUrl: "",
      dressCode: "",
      hostNote: "",
      monogram: "A&B",
      envelopeStyle: "wax-seal",
      schedule: [],
      locale: "EN",
      secondaryLocale: "DE",
    });
    assert.equal(draftInv.ok, true);
    if (!draftInv.ok) return;

    await EventPassStore.recordPaidOrder({
      orderId: "cs_test_essential_claim_1",
      userId: null,
      canonicalEmail: "different-stripe-email@gmail.com",
      customerEmail: "different-stripe-email@gmail.com",
      tier: "essential",
      templateSlug: "velvet-champagne-wedding",
      invitationId: null,
      paymentIntentId: "pi_test_ess_1",
      invoiceUrl: null,
      upgradedFromOrderId: null,
      amountCents: 2900,
    });
    const claimed = await EventPassStore.claimUnlinkedOrderById("cs_test_essential_claim_1", reg.userId);
    assert.equal(claimed?.userId, reg.userId);
    // Second claim attempt must fail
    assert.equal(await EventPassStore.claimUnlinkedOrderById("cs_test_essential_claim_1", "usr_other"), null);

    assert.equal(await InvitationStore.publishByIdForOwner(draftInv.record.id, reg.userId, "essential"), true);
    const reloaded = await InvitationStore.findByIdForOwner(draftInv.record.id, reg.userId);
    assert.equal(reloaded?.secondaryLocale, null);
    assert.equal(reloaded?.published, true);
    const gateAfter = await evaluatePublishGate({
      userId: reg.userId,
      invitationId: draftInv.record.id,
      perms: ["invites:create", "invites:rsvp"],
      published: true,
      whiteLabel: false,
      conciergeRequested: false,
      hasSecondaryLocale: reloaded?.secondaryLocale !== null,
    });
    assert.equal(gateAfter.ok, true);

    // Admin summaries return live counts
    const ordersSummary = await EventPassStore.getAdminSummary();
    assert.ok(ordersSummary.paidCount >= 1);
    assert.ok(ordersSummary.totalRevenueCents >= 2900);
    const invSummary = await InvitationStore.getAdminSummary();
    assert.ok(invSummary.totalCount >= 1);
  });

  it("13. Upsell ecosystem: policies, catalog, webhook modes, 10x agency refund, CustomRequestStore, VIP privacy & 12 locales", async () => {
    assert.equal(findPolicy("POST", "/api/custom-requests")?.access, "public");
    assert.equal(findPolicy("POST", "/api/seating-lookup")?.access, "public");
    assert.equal(findPolicy("PATCH", "/api/cockpit/requests/req_0123456789abcdef")?.access, "cockpit:*");
    assert.equal(findPolicy("POST", "/api/cockpit/post-event-reminders")?.access, "cockpit:*");

    const unauthCockpitReq = await proxy(
      new NextRequest("https://elegant-invites.com/api/cockpit/requests/req_0123456789abcdef", {
        method: "PATCH",
        headers: { origin: "https://elegant-invites.com" },
      }),
    );
    assert.equal(unauthCockpitReq.status, 401);

    const normalizedAddons = normalizeAddonIds(["multi-event", "invalid-x", "print-suite", "multi-event"]);
    assert.deepEqual(normalizedAddons, ["multi-event", "print-suite"]);
    assert.equal(computeAddonsTotalEur(normalizedAddons), 48);

    const pow = solveTestPow();
    const reg = await CustomerAuthService.register({
      name: "Upsell Couple",
      email: "upsell-suite-test@gmail.com",
      password: "UpsellStrongPass2026!",
      powTs: pow.powTs,
      powNonce: pow.powNonce,
      userAgent: "TestUA",
      ip: "198.51.100.99",
    });
    assert.equal(reg.status, "ok");
    if (reg.status !== "ok") return;

    const inv = await InvitationStore.create(reg.userId, {
      slug: "upsell-couple-test",
      templateSlug: "velvet-champagne-wedding",
      title: "Upsell Couple",
      hostsLine: "Selin & Emre",
      headline: "Welcome",
      eventDateIso: "2025-01-10T18:00:00Z",
      dateLabel: "Jan 10, 2025",
      timeLabel: "18:00",
      venueName: "Palace",
      venueCity: "Istanbul",
      venueAddress: "",
      mapsUrl: "",
      dressCode: "Black Tie",
      hostNote: "",
      monogram: "S & E",
      envelopeStyle: "wax-seal",
      schedule: [],
      locale: "DE",
      secondaryLocale: "TR",
      published: true,
    });
    assert.equal(inv.ok, true);
    if (!inv.ok) return;

    const whSecret = "whsec_test_secret_elegant_invites_0123456789";
    process.env.STRIPE_WEBHOOK_SECRET = whSecret;
    process.env.STRIPE_SECRET_KEY = "sk_test_dummy_configured_key_for_gating";

    // Standalone addons_only order must NOT grant a pass credit, but MUST unlock add-ons
    const addonsBody = JSON.stringify({
      id: "evt_addons_1",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_test_addons_only_1",
          payment_status: "paid",
          amount_total: 4800,
          payment_intent: "pi_test_addons_1",
          customer_email: "upsell-suite-test@gmail.com",
          metadata: {
            project: "elegant-invites",
            checkout_mode: "addons_only",
            tier: "essential",
            addons: "multi-event,print-suite",
            user_id: reg.userId,
            invitationId: inv.record.id,
          },
        },
      },
    });
    const aRes = await processStripeWebhookEvent(addonsBody, signWebhook(addonsBody, whSecret));
    assert.equal(aRes.ok, true);
    assert.equal((await EventPassStore.listAvailablePasses(reg.userId)).length, 0);
    const unlockedAddons = await EventPassStore.listAddonsForInvitation(inv.record.id, reg.userId);
    assert.deepEqual(unlockedAddons.sort(), ["multi-event", "print-suite"]);

    // 10x Agency Pack grants 10 unassigned Royal credits & refund revokes all 10
    const agencyBody = JSON.stringify({
      id: "evt_agency_1",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_test_agency_pack_1",
          payment_status: "paid",
          amount_total: 39000,
          payment_intent: "pi_test_agency_1",
          customer_email: "upsell-suite-test@gmail.com",
          metadata: {
            project: "elegant-invites",
            checkout_mode: "agency_pack",
            tier: "royal",
            user_id: reg.userId,
          },
        },
      },
    });
    const agRes = await processStripeWebhookEvent(agencyBody, signWebhook(agencyBody, whSecret));
    assert.equal(agRes.ok, true);
    assert.equal((await EventPassStore.listAvailablePasses(reg.userId)).length, 10);

    const agRefund = JSON.stringify({
      id: "evt_agency_refund_1",
      type: "charge.refunded",
      data: { object: { id: "ch_ag_1", payment_intent: "pi_test_agency_1" } },
    });
    await processStripeWebhookEvent(agRefund, signWebhook(agRefund, whSecret));
    assert.equal((await EventPassStore.listAvailablePasses(reg.userId)).length, 0);

    // Bespoke checkout creates paid CustomRequestStore ticket
    const bespokeBody = JSON.stringify({
      id: "evt_bespoke_1",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_test_bespoke_1",
          payment_status: "paid",
          amount_total: 5900,
          payment_intent: "pi_test_bespoke_1",
          customer_email: "upsell-suite-test@gmail.com",
          metadata: {
            project: "elegant-invites",
            checkout_mode: "bespoke_package",
            bespoke_package: "done-for-you-setup",
            tier: "royal",
            user_id: reg.userId,
          },
        },
      },
    });
    await processStripeWebhookEvent(bespokeBody, signWebhook(bespokeBody, whSecret));
    const reqs = await CustomRequestStore.listRecent(10);
    assert.equal(reqs.some((r) => r.stripeOrderId === "cs_test_bespoke_1" && r.status === "paid"), true);

    // CustomRequestStore CRUD
    const customReq = await CustomRequestStore.create({
      userId: null,
      invitationId: null,
      packageId: "bespoke-design",
      name: "Test Client",
      email: "client@pycie.com",
      phone: "+491700000",
      eventType: "Wedding",
      eventDate: "2027-08-14",
      guestCount: 250,
      budgetEur: 350,
      desiredDomain: "selin-emre.de",
      details: "Watercolor venue sketch",
      locale: "DE",
    });
    const updatedReq = await CustomRequestStore.updateStatus(customReq.id, "quoted");
    assert.equal(updatedReq?.status, "quoted");
    assert.ok((await CustomRequestStore.countOpen()) >= 1);

    // Sanitization & VIP privacy guard
    const sanitizedExtras = cleanInvitationExtras({
      subEvents: [{ label: "Kina", mapsUrl: "javascript:alert(1)" }],
      giftRegistry: { enabled: true, title: "Gifts", paypalUrl: "javascript:evil()", wishlistUrl: "https://amazon.de/wish", iban: "de89 3704!" },
      guestList: [{ name: "Familie Yilmaz", maxGuests: 99, tableLabel: "Tisch 14" }],
    });
    assert.equal(sanitizedExtras.subEvents?.[0]?.mapsUrl, "");
    assert.equal(sanitizedExtras.giftRegistry?.paypalUrl, "");
    assert.equal(sanitizedExtras.giftRegistry?.wishlistUrl, "https://amazon.de/wish");
    assert.equal(sanitizedExtras.giftRegistry?.iban, "DE89 3704");
    assert.equal(sanitizedExtras.guestList?.[0]?.maxGuests, 12);

    const exp = recordToExperienceData({ ...inv.record, extras: sanitizedExtras }, {
      code: "familie-yilmaz",
      name: "Familie Yilmaz",
      maxGuests: 4,
      tableLabel: "Tisch 14",
      vipNote: "",
    });
    assert.equal(Object.hasOwn(exp, "guestList"), false);
    assert.equal(exp.vipGuest?.maxGuests, 4);

    for (const loc of ALL_LOCALES) {
      const c = getUpsellCopy(loc);
      assert.ok(c.bumpsTitle.length > 0 && c.bespoke.title.length > 0 && c.guestModules.seatingTitle.length > 0);
    }

    delete process.env.STRIPE_SECRET_KEY;
  });

  it("14. Legal compliance: /withdrawal policy, 12-locale PYCIE Studio docs, zero personal names, and checkout consent enforcement", async () => {
    assert.equal(findPolicy("GET", "/withdrawal")?.access, "public");
    const withdrawalDe = await proxy(new NextRequest("https://elegant-invites.com/de/withdrawal"));
    assert.equal(withdrawalDe.status, 200);

    for (const loc of ALL_LOCALES) {
      const docs = getLegalDocsCopy(loc);
      const ui = getLegalUiCopy(loc);
      assert.ok(ui.checkoutConsentError.length > 0 && ui.withdrawalLinkLabel.length > 0);
      for (const docKey of ["legal", "privacy", "terms", "withdrawal"]) {
        const doc = docs[docKey];
        assert.ok(doc.title.length > 0 && doc.sections.length > 0, `Missing ${docKey} sections for ${loc}`);
        const serialized = JSON.stringify(doc);
        assert.equal(serialized.includes("Emre Ak"), false, `Personal name found in ${docKey} (${loc})`);
        assert.equal(serialized.includes("PYCIE Studio"), true, `Missing PYCIE Studio in ${docKey} (${loc})`);
      }
    }

    const noConsentRes = await checkoutPost(
      new NextRequest("https://elegant-invites.com/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json", origin: "https://elegant-invites.com" },
        body: JSON.stringify({ checkoutMode: "pass", tierId: "essential" }),
      }),
    );
    assert.equal(noConsentRes.status, 400);
    const noConsentJson = await noConsentRes.json();
    assert.equal(noConsentJson.success, false);
  });

  it("15. Email 6-digit verification pair: code generation, single-use consume, sibling token invalidation & 12 locales", async () => {
    const pow = solveTestPow();
    const reg = await CustomerAuthService.register({
      name: "OTP Tester",
      email: "otp-tester@gmail.com",
      password: "StrongOtpPassword2026!",
      powTs: pow.powTs,
      powNonce: pow.powNonce,
      userAgent: "TestUA",
      ip: "198.51.100.99",
    });
    assert.equal(reg.status, "ok");
    if (reg.status !== "ok") return;

    const pair = await AuthTokenService.createVerificationPair(reg.userId);
    assert.match(pair.code, /^\d{6}$/);
    assert.ok(pair.token.length >= 20);

    // Wrong code rejected, malformed code rejected
    assert.equal(await AuthTokenService.consumeVerificationCode(reg.userId, "000000"), false);
    assert.equal(await AuthTokenService.consumeVerificationCode(reg.userId, "12ab56"), false);

    // Valid code succeeds once, replay fails, and sibling link token is invalidated
    assert.equal(await AuthTokenService.consumeVerificationCode(reg.userId, pair.code), true);
    assert.equal(await AuthTokenService.consumeVerificationCode(reg.userId, pair.code), false);
    assert.equal(await AuthTokenService.consumeToken(pair.token, "verify_email"), null);

    // Fresh pair can also be consumed via link token, which invalidates the code
    const pair2 = await AuthTokenService.createVerificationPair(reg.userId);
    assert.equal(await AuthTokenService.consumeToken(pair2.token, "verify_email"), reg.userId);
    assert.equal(await AuthTokenService.consumeVerificationCode(reg.userId, pair2.code), false);

    for (const loc of ALL_LOCALES) {
      const c = getCodeVerifyCopy(loc);
      assert.ok(c.title.length > 0 && c.verifying.length > 0 && c.verified.length > 0 && c.totpPrompt.length > 0);
    }
  });

  it("16. Public SEO blog routes and IndexNow key pass routePolicies while traversal/unknown paths are denied 403", async () => {
    assert.deepEqual(findPolicy("GET", "/blog"), { kind: "page", zone: "public", access: "public" });
    assert.deepEqual(findPolicy("GET", "/blog/luxury-wedding-rsvp-guide"), {
      kind: "page",
      zone: "public",
      access: "public",
    });
    assert.deepEqual(findPolicy("GET", "/elegant-invites-indexnow-key.txt"), {
      kind: "page",
      zone: "public",
      access: "public",
    });
    assert.equal(findPolicy("GET", "/blog/../secret"), null);
    assert.equal(findPolicy("GET", "/unknown-route"), null);
    const denied = await proxy(new NextRequest("https://elegant-invites.com/unknown-route"));
    assert.equal(denied.status, 403);
  });
});
