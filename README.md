## Live Website

https://scentora-iota.vercel.app

---
# SCENTORA — Luxury Perfume Storefront

> **Project status (2026-11-14):** Phase 1 (frontend foundation) is **implemented, built and verified** — the storefront runs on local mock data. Phase 2 (Supabase commerce backend) is **fully specified but NOT approved or started**: no migrations written, no Supabase project provisioned, no credentials introduced. See [Current development phase](#current-development-phase) and `BUILD_STATUS.md`.

## Project overview

SCENTORA is a luxury editorial perfume e-commerce storefront for the Pakistani market, built as a modern Next.js application. Phase 1 delivers the complete public-facing storefront experience — an editorial homepage with a procedural 3D perfume-bottle hero, catalogue presentation and a committed visual identity — running entirely on local mock data with no backend dependency.

The backend (Supabase: PostgreSQL schema, row-level security, privilege layer, order/inventory RPCs and an admin panel) is designed and documented to implementation-ready detail in the handoff package's canonical top-level `docs/` folder (`docs/DATABASE.md`, `SECURITY.md`, `PHASE-2-SPECIFICATION.md`, …) and awaits owner sign-off before implementation begins.

## Business purpose

SCENTORA is planned as an online luxury-perfume boutique serving customers in Pakistan, with:

- a curated fragrance catalogue (products, variants, imagery, categories) presented with an editorial, high-end visual identity;
- checkout that supports both **guests** (no account, server-side identity handling) and **registered customers** (persistent profile, addresses, order history), designed with cash-on-delivery-friendly copy and delivery-zone configuration (`store_settings.serviceable_cities`);
- order tracking by reference/token without exposing customer data to anonymous callers;
- a **single-administrator** back office for catalogue management, order-status updates and stock adjustments, with an append-only inventory movement ledger for audit integrity.

Admin identity and privileges follow a protected model: `profiles.is_admin` can be set only by the database owner, never through the application or the API surface.

## Technology stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.4.4 (App Router), React 19.3, TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| 3D hero | Three.js 0.187 via `@react-three/fiber` + `@react-three/drei` (lazy-loaded, paused off-screen, static fallback for reduced motion / no WebGL) |
| Animation / icons | `motion`, `lucide-react` |
| Package manager | pnpm 12 (`packageManager` pinned) |
| Lint / types | ESLint 9 + `eslint-config-next`, `tsc --noEmit` |
| Backend (planned, Phase 2) | Supabase — PostgreSQL 17 target, RLS + explicit privilege layer, 8 SQL migrations (`0000`–`0007`), 7 SECURITY DEFINER RPCs |
| Deployment target (planned) | Netlify (frontend) + Supabase cloud (database) — see `docs/DEPLOYMENT.md` |

## Main features currently implemented

✅ **Implemented and verified (Phase 1 — mock data only):**

- Homepage: announcement strip, sticky header with accessible full-screen mobile menu, hero with **procedural 3D perfume bottle** (lazy-loaded, paused off-screen, static fallback for reduced motion / no WebGL), featured collection, collection tiers, fragrance families, brand story, footer.
- Design tokens and type system from PRD §2.2 (ivory / cream / burgundy / espresso / gold; Playfair Display + Inter).
- Central mock catalogue in `src/data/products.ts` — sample products and prices only.
- Responsive layout and accessibility envelope (verified in the V5 finalization pass).
- Product imagery is AI-generated concept photography standing in for real product photos (recorded in D-109/D-113; owner to replace or approve before launch).

⏳ **Planned, NOT implemented (Phase 2 — spec awaiting sign-off):**

- Supabase integration: schema, RLS, privilege layer, RPCs (`docs/DATABASE.md`, `SECURITY.md`).
- Catalogue served from the database; product detail pages; search.
- Authentication, customer profiles and address book.
- Cart, guest + registered checkout (`POST /api/checkout`), order confirmation.
- Order tracking route (`GET /api/order-tracking`).
- Admin panel: dashboard stats, product/variant/image/category/settings CRUD, order-status updates, stock adjustments (all user-scoped `is_admin()` gated).
- Inventory movement ledger behind the RPCs.

Deliberately absent from the header (not faked): search, account and cart controls — these arrive with Phase 2. Product cards are non-interactive (no PDPs yet).

## Existing project architecture

**Current (Phase 1):** a Next.js App Router application rendering entirely from local modules — `src/data/products.ts` supplies the catalogue; `src/lib/constants`, `src/lib/hooks` and `src/lib/utils` hold shared logic; `src/components/{layout,home,three,ui}` compose the UI; `src/types` holds the shared type system. No database, no network calls, no secrets.

**Specified (Phase 2):** Supabase-backed data layer with two independent security layers — explicit grants (migration `0001` default-privilege baseline + `0006` per-object minimum grants) and row-level security (`0002`); 7 application RPCs and 3 trigger functions (`0003`/`0004`) as `SECURITY DEFINER` functions with `SET search_path = ''` and in-body authorization; server-side privileged operations (admin table CRUD, guest checkout, tracking) behind Route Handlers / Server Actions after a user-scoped `is_admin()` check. Authoritative references: `docs/ARCHITECTURE.md`, `DATABASE.md` (§4–§6), `SECURITY.md` (§3, §9c/§9e/§9f), `docs/PHASE-2-SPECIFICATION.md`.

## Folder structure

```
.
├── src/
│   ├── app/                  # App Router pages and route handlers
│   ├── components/
│   │   ├── home/             # Homepage sections (hero, collections, story…)
│   │   ├── layout/           # Header, footer, announcement strip, menus
│   │   ├── three/            # Procedural 3D bottle (R3F)
│   │   └── ui/               # Shared UI primitives
│   ├── data/                 # Phase 1 mock catalogue (products.ts)
│   ├── lib/
│   │   ├── constants/        # Design tokens, copy constants
│   │   ├── hooks/            # Client hooks
│   │   └── utils/            # Helpers
│   └── types/                # Shared TypeScript types
├── public/                   # Static assets (incl. AI-generated concept imagery; raw/ kept for provenance)
├── research/                 # Written research audit + capture logs (V5.1 provenance; capture images are workspace-only, not re-exported)
├── AGENTS.md                 # AI-agent rules incl. the permanent one-ZIP delivery policy
├── BUILD_STATUS.md           # Verified build/test state per cycle
├── DECISIONS.md              # Decision log (D-1…D-129)
├── package.json / pnpm-lock.yaml / pnpm-workspace.yaml
├── next.config.ts / eslint.config.mjs / tsconfig.json
└── .env.example              # Placeholder-only environment template
```

**Documentation location:** the authoritative documentation ships **once**, in the handoff package's top-level `docs/` folder — one canonical copy of every file (`docs/DATABASE.md`, `SECURITY.md`, `TEST_PLAN.md`, `API-DOCUMENTATION.md`, `ARCHITECTURE.md`, `DEPLOYMENT.md`, `PHASE-2-SPECIFICATION.md`, `PHASE-2-RECONCILIATION.md`, …). It is **not duplicated** inside the project tree.

## Prerequisites

- Node.js **22.13+ (LTS)** — per `DEPLOYMENT.md` §2 (`node --version` must report v22.13+) — and pnpm 12 (the repo pins `packageManager: pnpm@12.16.1`; enable via `corepack enable` if pnpm is missing).
- No database, Supabase project, secrets or environment file are required for Phase 1 — the storefront runs on mock data.
- A modern browser; WebGL for the 3D hero (a static fallback renders for reduced-motion users or without WebGL).

## Installation instructions

```bash
# unzip the handoff package, then from the project/ directory:
pnpm install
pnpm dev        # http://localhost:3000
```

## Development commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Start the dev server at http://localhost:3000 |

## Production build commands

```bash
pnpm build      # production build (verified: succeeds on the V5-final baseline)
pnpm start      # serve the production build
```

## Lint and TypeScript commands

```bash
pnpm lint       # eslint (verified: 0 errors on the V5-final baseline)
pnpm typecheck  # tsc --noEmit (verified: 0 errors on the V5-final baseline)
```

## Environment-variable setup

Phase 1 requires **no** environment file. The template `.env.example` ships with safe placeholders only — copy it to `.env.local` at Phase 2 time and fill in real values from your Supabase project; never commit secrets.

| Variable | Placeholder value | Used for |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://YOUR_PROJECT.supabase.co` | Supabase project URL (Phase 2) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `YOUR_PUBLISHABLE_KEY` | Browser/anon access, publishable key (Phase 2) |
| `SUPABASE_SECRET_KEY` | `YOUR_SECRET_KEY` | Server-only secret-key client (Phase 2; never exposed client-side) |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Absolute-URL generation |

## Supabase integration status

**Specified, not connected.** The complete database design is documented — 10 tables, 8 migration files (`0000_extensions` … `0007_profiles_column_privileges`, full SQL in `docs/DATABASE.md` §6), RLS policy set (`SECURITY.md` §3), the final privilege matrix (`SECURITY.md` §9e), and the per-function authorization record for all 10 documented functions (`SECURITY.md` §9f). The default-privilege baseline follows the official Supabase guidance (`guides/api/securing-your-api`) with managed-role (`supabase_admin`) limits documented. Verification tests `I-PRV-001`–`I-PRV-014` (`TEST_PLAN.md` §12) are **proposed only — none executed**, because no Supabase project exists. Provisioning is owner-gated (decisions D-1…D-7) and belongs to Phase 2.

## Deployment target

Frontend: **Vercel** (currently deployed and accessible at [https://scentora-iota.vercel.app](https://scentora-iota.vercel.app)). Database: **Supabase cloud** (PostgreSQL 17 target; planned, not provisioned or connected). The original deployment documentation references Netlify as the planned frontend host and must be reconciled with the current Vercel deployment. The live frontend does not mean the Supabase backend or commerce functionality is complete.

## Current development phase

- **Phase 1 — Foundation & Design: COMPLETE.** Verified on the V5-final baseline: `pnpm typecheck` 0 errors, `pnpm lint` 0 errors, `pnpm build` success, accessibility and functional probes passed. Post-finalization audits 1–3 (compatibility, default-privilege hardening, security-specification completion) adjusted documentation only — application source is unchanged since the verified build.
- **Phase 2 — Supabase commerce backend: NOT APPROVED, NOT STARTED.** The technical specification is at `docs/PHASE-2-SPECIFICATION.md` v2.4 and awaits owner sign-off on decisions D-1…D-7 (`DECISIONS.md`).

## Future development roadmap

1. **Owner sign-off (gates everything):** D-1 category taxonomy · D-2 optional compare-at price column · D-3 launch cities · D-4 first admin identity (DB-owner SQL only) · D-5 Supabase region + plan · D-6 optional storefront fetch-failure fallback · D-7 PostgreSQL 17 confirmation.
2. **Phase 2 provisioning:** create `scentora-dev` Supabase project, apply migrations `0000`–`0007`, run the `I-PRV-001`–`I-PRV-014` privilege gate, provision the first admin via DB-owner SQL, record engine version.
3. **Phase 2 feature layer:** data-layer clients → catalogue & PDPs → auth/profiles/addresses → cart & checkout (guest + registered) → tracking → admin panel → inventory ledger — in the order fixed by `docs/PHASE-2-SPECIFICATION.md` §5.
4. **Content & launch:** replace AI-generated concept imagery with approved product photography, finalise copy and cities, then repeat the verification gate on production.

*Nothing in this README describes working backend functionality — the backend is a completed, audited specification awaiting approval. All implemented functionality is the Phase 1 storefront listed above.*
