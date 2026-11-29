# Elegant Invites — Product Blueprint & Scale Strategy

**Domain:** `https://elegant-invites.com`  
**Owner:** Pycie (`pycie.com`)  
**Model:** High-margin Self-Serve Digital Product (~95% gross margin, zero physical fulfillment)

---

## 1. Core Value Proposition

Couples and event hosts replace expensive printed cards and messy WhatsApp/Excel guest tracking with a curated mobile-first luxury digital invitation (`elegant-invites.com/i/[slug]`):
1. Pick a bespoke editorial design (Wedding, Engagement, Sünnet, VIP Soirée).
2. Customize names, schedule, dress code, Google Maps venue link, and cover mood in 3 minutes inside Studio.
3. Pay once per event via Stripe Checkout / Apple Pay / Card — instant publish.
4. Share one link via WhatsApp or Instagram; track live RSVPs, meal choices, and guest photo wall uploads.

---

## 2. Pricing Tiers (One-Time Event Passes)

| Tier | Price | Core Entitlements | Target Margin |
|---|---:|---|---|
| **Essential** | **€29** | 1 published digital invitation, interactive RSVP form, map & calendar links, 12-month hosting | ~96% |
| **Signature** | **€49** | Everything in Essential + Custom URL slug, QR-Code Guest Photo Wall (up to 500 photos), bilingual invitation (`EN` / `DE` / `TR`), CSV guest export | ~95% |
| **Royal** | **€79** | Everything in Signature + Unlimited Photo Wall, White-label footer toggle (removes "Crafted with Elegant Invites"), 24-month archive & concierge template tweak | ~94% |

---

## 3. Built-In Viral Growth Loop (K-Factor)

- Every **Essential** and **Signature** invitation displays a refined editorial colophon at the bottom:  
  *"Crafted with Elegant Invites · Create yours"* (`https://elegant-invites.com/?ref=invite`).
- 1 paying couple shares the link with **150–400 wedding guests** — high-intent peers actively planning weddings, engagements, and sünnet celebrations.
- **Royal (€79)** monetizes white-labeling cleanly without hurting conversion on lower tiers.

---

## 4. 7-Day Launch & Cutover Roadmap

1. **Days 1–2 (Foundation & Luxury Experience — Complete):** Next.js 16 Zero-Trust proxy, PostgreSQL schema, Stripe Checkout + Webhook isolation, multi-locale foundation (`EN` + `DE` + `TR`), 8 luxury suites (Wedding, Sünnet, Kına, Engagement, VIP Soirée), tactile wax-seal envelope reveal, live countdown, event timeline, `.ics` calendar download, Google Maps deep link, dynamic WhatsApp OG images (`/i/[slug]/opengraph-image`).
2. **Days 3–4 (Self-Serve Studio & DB Persistence — Complete):** Split-screen Studio editor + live mobile preview (`/studio`), PostgreSQL + local-dev fallback `InvitationStore`, live RSVP summary + CSV export (with formula-injection protection), printable PNG QR code generator, and Stripe auto-publish hook.
3. **Day 5 (Checkout, Mail & Media Cutover):** Connect live `DATABASE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `MAILFORGE_API_KEY`, and R2/Vercel Blob for the QR Guest Photo Wall upload endpoint.
4. **Day 6 (Vercel + DNS Cutover):** Link Vercel project, switch `elegant-invites.com` DNS from legacy VPS Nginx to Vercel Edge, verify `HTTP 200`, `X-Vercel-Cache: HIT`, and submit `sitemap.xml` via Google Search Console API.
5. **Day 7 (Paid Reels Funnel):** Launch vertical 10-second mobile-preview reels on Meta Ads (DE / TR / UK / Dubai) pointing directly to `/templates` and `/i/[slug]` demos.
