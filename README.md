# Elegant Invites (`elegant-invites.com`)

Self-serve digital luxury invitations, live RSVP management, and guest photo walls — built on the **Pycie Next.js 16 Zero-Trust & Edge-SEO Foundation**.

## Quick Start

```powershell
npm install
copy .env.example .env.local
npm run dev
```

## Verification & Audits

```powershell
npm run typecheck
npm run lint
npm run audit
npm run build
```

## Architecture Highlights

- **Next.js 16 Zero-Trust Proxy (`src/proxy.ts`):** Deny-by-default route policies, CSRF origin guard, Layer-7 rate limiting, anti-spoofing `x-user-*` stripping, stateful `Sitzungswachdienst` with 15-min `jti` rotation & theft wipe, and Pure Capability RBAC (`*`, `cockpit:*`, `invites:*`).
- **Pycie Global SEO Standard:** Targeted `htmlLimitedBots` regex (`SEO_AND_AI_BOT_UA_RE`), `generateStaticParams()` on dynamic template pages, `robots.ts` allowing AI search bots, `X-Robots-Tag: noindex, follow` + `rel="nofollow"` + `prefetch={false}` on unindexed foreign language routes (`/de`, `/tr`) during Stage 1 launch.
- **Multi-Tenant Billing Isolation:** Stripe Checkout sessions always tag `metadata[project]=elegant-invites`, verified via HMAC-SHA256 webhook signatures.
- **PostgreSQL + TLS-443 HTTPS Tunnel:** Supports standard Postgres URLs and Pycie VPS TLS-443 tunnel (`pgtunnel=https`), with safe local-dev JSON store fallback when `DATABASE_URL` is unset.

See [docs/PRODUCT_BLUEPRINT.md](./docs/PRODUCT_BLUEPRINT.md) for product strategy, pricing tiers, and launch roadmap.
