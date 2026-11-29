<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Project Architecture Rules — Elegant Invites (`elegant-invites.com`)

> **Platform:** Self-Serve Digital Luxury Invitations, Live RSVP & Guest Photo Wall  
> **Owner:** Pycie (`pycie.com`)  
> These rules are **mandatory** for all contributors — human or AI.

---

## 1. Component-Based Architecture

- Every piece of UI **must** be a component. Pages are composers only — no inline JSX markup beyond composing components.
- Each component gets its **own file** named `PascalCase.tsx` with `export default function` (exception: `src/components/ui/animated-theme-toggler.tsx` per Pycie UI Standard #13).
- Import components directly from their file path — no barrel `index.ts` files.
- Keep component and module files concise (`< 150` lines).
- Every component defines an explicit `interface Props` (or `type Props`) in the same file. Zero `any`.

---

## 2. File & Folder Structure

```
elegant-invites/
├── docs/                       # Product blueprint, pricing, viral funnel & launch roadmap
├── scripts/                    # Pre-dev guard, password hashing, Pycie security/SEO audits
└── src/
    ├── app/                    # Next.js 16 App Router (pages, layouts & API routes ONLY)
    ├── components/             # Reusable UI components
    ├── data/                   # Template catalog & structured product datasets
    ├── db/                     # Lazy PostgreSQL pool, TLS-443 tunnel & SQL schema
    ├── lib/                    # Pure utilities, constants, permissions, routePolicies, sicherheit/
    ├── services/               # Business logic, billing, mail, i18n, sicherheit/
    ├── styles/                 # Global styles (only globals.css lives here)
    ├── translations/           # Locale dictionaries (ITranslation.ts, en/, de/, tr/)
    ├── types/                  # Shared TypeScript interfaces & types (*.types.ts)
    └── proxy.ts                # Next.js 16 5-Step Zero-Trust Proxy Engine
```

---

## 3. Server vs. Client Components & Next.js 16 `instant = false`

- Default to Server Components. Only add `"use client"` on the smallest leaf component needing state/browser APIs, with a comment above `"use client"` explaining why.
- Every page calling `TranslationService.GetUserTranslations()` / `cookies()` / `headers()` **must** export `export const instant = false;` before `generateMetadata`.
- Every page **must** export `generateMetadata` (never static `metadata`, except root `layout.tsx`).

---

## 4. API Routes & Zero-Trust Engine (`src/proxy.ts`)

- API routes live in `src/app/api/[resource]/route.ts` and always return `ok()` or `err()` from `@/lib/api`.
- Every page and API verb must be declared in `src/lib/routePolicies.ts` (deny-by-default `403`).
- `src/proxy.ts` enforces all 5 Pycie Zero-Trust steps (`findPolicy` -> strip `x-user-*` -> public bypass -> `getSessionUser` + `.banned` -> `hasPermission` -> verified `x-user-*` headers).
- Never use Groq (`GROQ_API_KEY`, `api.groq.com`) anywhere.
- Run `npm run typecheck && npm run lint && npm run audit && npm run build` before every commit.
