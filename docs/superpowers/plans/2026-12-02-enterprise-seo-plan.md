# Enterprise SEO & GEO Execution Plan — `elegant-invites.com` (2026-12-02)

## 1. Baseline Audit (2026-12-02)
- **Google Search Console (28d):** `1` click · `12` impressions · Ø Position `18.5` (`sc-domain:elegant-invites.com`).
- **Sitemap Coverage:** Only `24` static URLs (`/`, `/templates`, `/templates/[17]`, `/pricing`, `/legal`, `/privacy`, `/terms`, `/withdrawal`).
- **Critical Blockers Identified:**
  1. `/blog` and `/elegant-invites-indexnow-key.txt` returned `HTTP 403 Forbidden` because `src/lib/routePolicies.ts` enforced deny-by-default without allowlisting them.
  2. No live blog feed consumer existed for PYCIE's multi-site SEO autopilot (`siteId=elegantinvites`).
  3. Heim-PC `daily-seo-agy-homepc.mjs` did not yet include `elegantinvites` in `ACTIVE_SITES`, leaving `seo-multisite-state.json` at `0` clusters.
  4. No project-local `seo-daily-flywheel.mjs`, `seoLearnedBoosts.json`, or Windows Scheduled Task on the Heim-PC.
  5. Missing from PYCIE CRM Portfolio Dashboard (`/crm/portfolio`).

## 2. Stage-1 vs. Stage-2 Indexing Strategy
- **Stage 1 (Active):** Concentrate 100% of Google crawl budget and canonical authority on English (`INDEXED_FOREIGN_SEO_LANGS = []`). All 11 foreign locales (`de`, `tr`, `ar`, `fr`, `es`, `it`, `nl`, `ru`, `pl`, `pt`, `sq`) remain live for guests and hosts with `X-Robots-Tag: noindex, follow` and `rel="nofollow"` on language switchers.
- **Stage 2 Unlock Criteria:** Activate `INDEXED_FOREIGN_SEO_LANGS = ["tr", "de", "ar"]` once core English `/blog/*` and `/templates/*` pages achieve >= 3 Top-10 rankings and sustained impressions in GSC.

## 3. Core Content Pillars & Money-Page Funnel
1. **Digital Wedding Invitations with Live RSVP & Seating Lookup** (`/templates`, `/pricing`) — zero subscription, €29–€79 one-time pass.
2. **Multicultural Celebration Suites (Kına / Henna Night & Sünnet)** (`/templates/bosphorus-kina-ruby`, `/templates/istanbul-imperial-sunnet`, `/templates/sehzade-ferman-sunnet`).
3. **QR Guest Photo Wall Without App Download** (Signature €49 & Royal €79 tiers).
4. **12-Language RTL-Ready Event Invitations & Transparent One-Time Pricing** (anti-subscription positioning vs. recurring SaaS tools).

## 4. Technical Deliverables
1. **Live Editorial Journal (`/blog` & `/blog/[slug]`):**
   - Server-rendered consumer (`src/lib/seo/elegantBlogFeed.ts`) fetching `https://pycie.de/api/seo-blog/feed?siteId=elegantinvites` (with `www.pycie.com` fallback).
   - `Article`, `BreadcrumbList`, and `FAQPage` JSON-LD serialized safely with `serializeSafeJsonLd`.
   - Zero-Trust allowlist in `src/lib/routePolicies.ts` and localization support in `src/lib/seoLocales.ts`.
2. **IndexNow & Discovery:**
   - Static verification file `public/elegant-invites-indexnow-key.txt` (`e1a8c4f2b9d70536a4e8c2f1b7d9043e`).
   - Dynamic `src/app/sitemap.ts` appending all published `/blog/[slug]` URLs.
   - Dynamic `src/app/llms.txt/route.ts` exposing `/blog` and live article URLs for AI crawlers.
   - Footer internal link to `/blog` (`Journal`) for sitewide discovery.
3. **Autonomous Daily Flywheel (`ELEGANT_INVITES_Daily_SEO_Flywheel` at 07:30 CET on Heim-PC):**
   - `scripts/seo-daily-flywheel.mjs` + `scripts/seo-gsc-client.mjs` + `scripts/seo-ping.mjs`.
   - Daily Google Autocomplete harvesting into `src/data/seoLearnedBoosts.json`.
   - Daily GSC `sc-domain:elegant-invites.com` telemetry, stale sitemap cleanup, canonical `sitemap.xml` PUT, and IndexNow batch ping (`HTTP 200/202`).
   - Striking-Distance (`pos 4-25`, `impr >= 2`) and Low-CTR (`pos <= 10`, `CTR < 3%`) tracking in `data/seo-flywheel/latest-report.json`.
4. **PYCIE Heim-PC Cluster Rollout + CRM Portfolio Integration:**
   - Daily 5-language SSR cluster generation via `PYCIE_Daily_SEO_Agy_Autopilot` (06:35 CET).
   - Integrated into `/crm/portfolio` alongside all PYCIE properties.
