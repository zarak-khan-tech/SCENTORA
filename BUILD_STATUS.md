# SCENTORA — Build Status

Status vocabulary: NOT STARTED · IN PROGRESS · BLOCKED · VERIFIED · COMPLETED (PRD §16).
State labels used below: **IMPLEMENTED** (code exists) · **TESTED & VERIFIED** (executed check with recorded result) · **DOCUMENTED, NOT IMPLEMENTED** (spec/design only) · **PLANNED** (scheduled phase) · **BLOCKED** · **AWAITING OWNER APPROVAL**.

| Phase | Status |
|---|---|
| 0 — Documentation | COMPLETED — canonical documentation in `docs/` (bundle v2.12; Phase 0 design record with dated, snapshot-labelled history) |
| 1 — Foundation & Design | IN PROGRESS → V2 redesign + V3 refinement + V4 photoreal pass + V5 realism pass + V5.1 correction pass + V5 FINALIZATION pass + POST-FINALIZATION AUDIT pass done in remote workspace; VERIFIED by build/lint/typecheck against a fresh production server (two stale-server traps caught and corrected during V5 verification), zero overflow measured at 1440/1024/768/430/390/360, reduced-motion and no-WebGL fallbacks screenshot-verified, A/B glass comparison re-measured, mobile-menu breakpoint guard probe-verified; awaiting owner's visual review on Windows before COMPLETED |
| 2 — Commerce backend (Supabase) | PLANNED — spec **v2.4** at `docs/PHASE-2-SPECIFICATION.md` (v2.1 platform-compatibility layer → v2.2 four-statement default-privilege baseline → v2.3 security-specification completion → v2.4 audit corrections); conflict mapping in `docs/PHASE-2-RECONCILIATION.md` §3; privilege matrix SECURITY §9e / DATABASE §6.0a; privilege gate TEST_PLAN §12 (`I-PRV-001`–`014`, PROPOSED — none executed); the authoritative seven-decision register **D-1…D-7** (spec §9) is AWAITING OWNER APPROVAL — **D-6 is optional**; **implementation NOT approved** — no migrations written, no project connected, no secrets |
| 2–8 | NOT STARTED (implementation) |

## Current authoritative state (2026-11-15 — ZIP 13-FINAL handoff)

- **Application source:** identical to the V5-final verified baseline (`scentora-phase1-v5-final-r3.zip`) — typecheck 0 errors, lint 0 errors, production build success, measured during the V5 finalization pass; no source changes since (every subsequent cycle is documentation-only). Phase 1 status as in the table: awaiting the owner's Windows visual review before COMPLETED.
- **Phase 2 specification:** **v2.4** (`docs/PHASE-2-SPECIFICATION.md`). Documentation bundle: **v2.12** (`docs/DOC-CHANGELOG.md`, newest entry on top).
- **Decision register:** the authoritative seven decisions **D-1…D-7** — identical in spec §9, PHASE-2-RECONCILIATION §3 and OUTSTANDING-DECISIONS.md. **D-6 (optional storefront fetch-failure fallback) is optional**; D-1…D-5 and D-7 must be signed off before Phase 2 implementation starts. Movement taxonomy incl. `initial` is resolved — not a pending decision.
- **Verification gate:** TEST_PLAN §12 `I-PRV-001`–`I-PRV-014` — including the two-catalog ownership audit `I-PRV-014` (`pg_class` for relations, `pg_proc` for functions in `public`, per Supabase KB 448af9) — is **PROPOSED, none executed**; it runs at Phase 2 provisioning against `scentora-dev`. No Supabase project exists.
- **Canonical documentation:** the handoff's top-level `docs/` folder (no in-tree duplicates; the project tree's entry point is `project/README.md`). Current handoff package: **`SCENTORA_HANDOFF_2026-11-15-FINAL.zip`** — one ZIP, no previous archives, no historical screenshots, no duplicate files.
- Phase 2 implementation remains **NOT approved**; no migrations created, no Supabase project provisioned or connected, no credentials introduced.

## ZIP 13 final documentation correction (2026-11-15, D-131)

Main audit of ZIP 13 passed; final docs correction before owner approval — `project/BUILD_STATUS.md` modernized only: (1) Phase 2 specification reference corrected v2.2 → current **v2.4** (the v2.1/v2.2/v2.3 progression kept as history); (2) the authoritative seven-decision register **D-1…D-7** replaces the "D-1…D-6 + D-7" phrasing, with **D-6 explicitly optional**; (3) the outdated Phase 0 documentation path (`download/scentora-docs/`) corrected to the canonical top-level `docs/`; (4) the outdated spec §16 register pointer corrected to §9; (5) the current handoff dated 2026-11-15 (`SCENTORA_HANDOFF_2026-11-15-FINAL.zip`); (6) every dated historical section below labelled as a **historical snapshot**, content preserved verbatim. A "Current authoritative state" section was added above. Application source unchanged; no migrations, project, or credentials.

## Post-finalization audit pass (2026-11-10)

*(Historical snapshot — preserved as record; the current authoritative state is the status table and the section above.)*

Architecture reconciliation only — no Phase 2 implementation. V5 finalization code preserved (baseline tag `v5-final-baseline`; the audit pass touched exactly two source files: `SiteHeader.tsx` breakpoint guard, `site.ts` COD copy). Applied: mobile menu auto-closes when the viewport crosses to desktop width (inert + scroll lock released); COD strip/menu copy "Cash on Delivery at launch" (no operational-checkout implication); PHASE-2-SPECIFICATION v2.0 realigned to the Phase 0 architecture with an 18-point conflict mapping (`docs/PHASE-2-RECONCILIATION.md`); admin authorization model corrected to the protected `profiles.is_admin` design (D-123 — the v1 spec's `raw_user_meta_data` role proposal was insecure); inventory taxonomy unified on the original five types incl. `initial` (DATA-DICTIONARY corrected to v2.7; DOC-CHANGELOG v2.7); compare-at price recorded as decision D-2 (schema column recommended, display logic only after workflow approval); all 14 Phase 0 docs labelled as historical records with current status; DECISIONS D-123…D-125 recorded.

## Supabase platform-compatibility pass (2026-11-11, post-finalization audit 2)

*(Historical snapshot — preserved as record; the current authoritative state is the status table and the section above.)*


Documentation-only (D-126): explicit Data API table-privilege matrix added to SECURITY §9e + DATABASE §6.0a and applied to the migration plan (0001 default-privilege baseline; 0006 renamed `0006_function_table_privileges.sql` with table + sequence grants) — minimum privileges, never GRANT ALL, `profiles.is_admin` protection preserved; PostgreSQL target updated 15 → 17 (Supabase platform default, `I-PRV-008` version gate); Supabase CLI v3 local-first workflow with confirmation-gated hosted pushes documented (DEPLOYMENT §3.3); TEST_PLAN §12 privilege-verification gate (`I-PRV-001`–`008`); `DATABASE (1).md` duplicate flagged for deletion from the owner-side bundle. No application code changed; V5 finalization preserved; no migrations, project, or credentials.

## ZIP 12 audit corrections (2026-11-15, D-130)

*(Historical snapshot — preserved as record; the current authoritative state is the status table and the section above.)*


Owner review of `SCENTORA_HANDOFF_2026-11-14.zip` closed out — docs/test-spec only: (1) RECONCILIATION §3 rewritten to the authoritative seven-decision register (all three documents agree; movement taxonomy resolved; D-2 two-part; D-7 PG17; "All six" and v2.0-current claims fixed; precedence → spec v2.4); (2) I-PRV-014 extended with the `pg_proc` function-ownership audit per KB 448af9 (PROPOSED — none executed, no environment exists); (3) handoff manifest classifications corrected (0 added / 14 modified / 68 unchanged / 12 removed vs ZIP 11 — five pre-existing files no longer misclassified as added); (4) DOC-CHANGELOG version metadata fixed and the 14 shared 2026-11-10 banners snapshot-labelled with pointers to the current status (spec v2.4, register D-1…D-7). Application source unchanged. No migrations, project, or credentials.

## ZIP 11 audit corrections (2026-11-14, D-129)

*(Historical snapshot — preserved as record; the current authoritative state is the status table and the section above.)*


Owner review of `SCENTORA_HANDOFF_2026-11-13.zip` closed out — docs-only: (1) REVOKE ALL semantics corrected (absolute; three mechanisms A/B/C separated) in DATABASE §6.0a / SECURITY §9e, verification I-PRV-005/011/014 now assert zero applicable privileges incl. PG17 set; (2) decision register unified (D-1…D-7; movement taxonomy closed); (3) README paths → canonical top-level `docs/`, Node 22.13+ reconciled, project/docs duplicates removed from export; (4) the ten research/captures PNGs excluded from the handoff (workspace copies kept). Application source unchanged from the verified V5-final build. No migrations, project, or credentials.

## R3 final security-specification pass (2026-11-13, D-128)

*(Historical snapshot — preserved as record; the current authoritative state is the status table and the section above.)*


Documentation-only: v2.10 bundle + spec v2.3 — per-function authorization & grant matrix (SECURITY §9f, 10 functions), supabase_admin managed-role limits fenced (DATABASE §6.0a / SECURITY §9e), verification gate extended to I-PRV-001–014 with an explicit PROPOSED-vs-executed status note, API-DOCUMENTATION aligned to §9f, project README fully restored. Application source unchanged from the verified V5-final build (typecheck 0, lint 0, production build success — no rebuild required). No migrations, project, or credentials.

## Default-privilege hardening pass (2026-11-13, D-127)

*(Historical snapshot — preserved as record; the current authoritative state is the status table and the section above.)*


Documentation-only: v2.9 bundle + spec v2.2 — official four-statement default-privilege baseline in 0001 (REVOKE ALL tables/sequences/functions + global PUBLIC-execute), 0006 trigger-only-function revokes, TEST_PLAN §12 extended to I-PRV-001–011, SECURITY §9c/§9e + §15 checklist updated. Application source unchanged from the verified V5-final build (typecheck 0, lint 0, production build success — no rebuild required).

## Phase 1 — what exists

- Next.js 16.4.4 App Router scaffold (`p1-01`) extended into the full Phase 1 homepage.
- Design tokens per PRD §2.2 in `src/app/globals.css` (Tailwind v4 `@theme`).
- Sections: announcement, header + mobile menu, editorial hero (+3D flacon), featured collection, tiers, families, story, footer.
- Mock catalogue: `src/data/products.ts` (6 sample products, PKR) with local concept imagery.
- **Redesign pass (`p1-03`/`p1-04`)**: six AI-generated product photographs (`public/images/products/*.webp`, 4:5, one per product — art direction per product, one campaign ground); photo-based product cards; campaign-first hero with italic display accent, micro-facts strip and film-grain texture; refined procedural flacon (straighter walls, defined shoulder, faceted cap, canvas-textured framed label); text-forward family tiles and tier tiles with scent cross-references.
- **V3 refinement pass (`p1-06`)**: two-column mobile product grid with corrected `next/image` `sizes` (50vw mobile / 33vw desktop); container gutter widened to 20px on mobile (measured 390px right-edge tightness — no overflow existed, this is deliberate negative space); hero headline rebalanced (`text-balance`, smaller base size); WCAG 2.2 SC 2.5.8 touch targets (header links 41px, footer links 32px, previously 17px); tier tiles comfortable at tablet widths; section headings use balanced text wrapping. All six product photographs re-reviewed and preserved unchanged. 3D scene lifecycle re-audited (texture disposal, DPR cap, off-screen pause, reduced-motion) — no changes required.
- **V5 FINALIZATION pass (2026-11-10)**: independent-audit corrections on top of V5.1, verified against the actual workspace first (baseline rebuilt from the delivered `scentora-phase1-v5.1.zip`, git history reconstructed V3→V4→V5→V5.1, tag `v5.1-baseline`, working tree byte-clean against the ZIP). Changes: (A) site metadata claims corrected — metaTitle "Delivered Across Pakistan" and the description's guest-checkout/order-tracking promises removed (nationwide coverage and those features are not established; PRD §3.2 and Phase 2+ scope); (B) mobile menu now has a complete accessibility envelope — Tab/Shift+Tab focus trap, `inert` applied to everything outside the header while the dialog is open, focus restored to the toggle on every close path (Escape, X, link tap); (C) `--color-taupe` darkened `#8B7E72` → `#7A6C60` (3.66:1 → 4.71:1 on ivory) fixing the two failing labels (hero rail 10px, card size 11px) at the token source, identity preserved; (D) price display standardized to the SRS convention `Rs X,XXX` (`formatPrice` prefix changed from `PKR`); (E) handoff-doc inconsistencies resolved by decision: inventory movement taxonomy includes `initial` and compare-at price stays a reserved nullable column with no sale logic (DECISIONS D-121/D-122; canonical in `docs/PHASE-2-SPECIFICATION.md` §9 D-1/D-2); (F) placeholder email already labelled SAMPLE and rendered with its note in the footer — verified, unchanged; (G) 3D review — variant B retained as default on existing evidence (software-GL B ≈ 5 fps / 11 MB vs A ≈ 11 fps / 11 MB; fallbacks screenshot-verified), bottle NOT rebuilt, target-hardware performance still unmeasured.
- **V5.1 correction pass (`v5.1`)**: (1) the flacon is now CONSTRUCTED geometry — extruded rounded-rect outer shell with real bevels, extruded BackSide inner cavity, shaped liquid volume with per-corner radii and an inset meniscus, smooth lathe shoulder, rebuilt collar/pump/cap assembly, all disposed on unmount (no stacked primitives); the cavity interior was brightened to warm glass tones so the headspace reads like a real bottle against light; (2) genuine reference research was performed: Byredo + Le Labo captured clean at 1440/390, MLM + Diptyque partial (region gates), Frédéric Malle FAILED (403) — see research/REFERENCE-AUDIT-V5.1.md; the existing homepage patterns (heading+lede, metadata hierarchy, 2-col mobile grid) matched the strongest references and were verified rather than changed; (3) photography: ivory-jasmine and santal-veil regenerated from the master reference to enforce the solid gold cap / no exposed atomizer; santal re-framed to ~65-70%; the master itself was re-derived from the poster (wordmark stripped) so raws exist in-repo again; (4) A/B re-measured on software GL: B ≈ 5 fps / 11 MB, A ≈ 11 fps / 11 MB.

  Owner comparison procedure (real GPU, F:\Scentora):
    1. `pnpm build && pnpm start`, open http://localhost:3000/?glass=a and then ?glass=b
    2. In each tab: DevTools → Performance → record 5 s with the hero in view;
       compare "Frames" (fps) and scripted heap, or use Chrome Task Panel
       (Shift+Esc) per-tab GPU/Memory. The variant that stays smooth at the
       default DPR on the i7-7700HQ becomes DEFAULT_GLASS_VARIANT in
       src/components/three/PerfumeScene.tsx.
- **V5 realism pass (`v5`)**: the hero flacon rebuilt as a HOLLOW bottle — a transmissive outer shell around an opaque BackSide cavity wall, so the headspace shows the shaded inside of the back wall instead of the page behind (the root cause of V4's "white slab"); thin-wall refraction, dark-field lighting (dimmed softboxes, darkened interior), liquid contained in the cavity with a box-profile meniscus, visible dip tube, label moved to the exterior front face, slimmer refined cap. All seven product photographs reference-edited from the approved master via image-edit (z-ai SDK called directly — its CLI sends a broken request shape), eliminating V4's duplicate plaques; wordmark overlaid locally; framing normalised to ~65–80% bottle height with headroom; one scene drifted to a lifestyle shot and was regenerated. Hero poster replaced with a full-bottle master composition. Card alt texts matched to the new photography. A/B glass re-measured on the software renderer: B ≈ 4 fps / 12 MB, A ≈ 9 fps / 12 MB (B's heap down from 32 MB in V4 thanks to thin hollow walls); owner's real GPU still untested.
- **V4 photoreal pass (`v4`)**: hero flacon rebuilt as a rectangular slab bottle (rounded edges, thick base, shoulders, neck, gold collar, ivory pump + dip tube, faceted gold cap) with physically-based glass (`MeshPhysicalMaterial` transmission, chosen via a measured A/B against the refined fake-glass shell — both stay available at `?glass=a|b`); alpha-blend amber liquid with a visible level and meniscus contained inside the cavity; flat opaque paper label with real Playfair typography; studio environment rebuilt as a dark room with distinct softboxes (long vertical highlights, warm back rim); motion redesigned as a ±17° oscillation over ~29 s with damped pointer parallax (fine pointers only). Product photography rebuilt around ONE signature flacon: master reference image, six scent variations from a shared verbatim prompt, two defect regenerations, blank generator labels overlaid locally with the real wordmark, 4:5 WebP. Static hero fallback is now a photographic poster of the same bottle (was an SVG illustration). Card metadata bumped to 9–10px and tier cross-reference lines contrast-fixed.

## How to run (Windows, `F:\Scentora`)

1. Unzip the project into `F:\Scentora` (keep the folder contents at the root).
2. `pnpm install` (Node 22.13+ or 24.x; pnpm 9+).
3. `pnpm dev` → open `http://localhost:3000`.

## Known limitations (Phase 1 by design)

- Product imagery is **AI-generated concept photography** standing in for real product photos (recorded in D-109, refined in D-113); the owner should replace or approve it before launch.
- The hero 3D bottle is stylised-realistic procedural glass, not a photoreal render; transmission performance on the owner's i7-7700HQ is untested here — compare `?glass=a` vs `?glass=b` (D-114/D-117) and report back. V5.1 software-GL measurement: B ≈ 5 fps / 11 MB vs A ≈ 11 fps / 11 MB.
- The 3D bottle and the photographic poster/product shots share one design language (slab flacon, gold cap, cream label) but are not pixel-identical renderings of each other; identity consistency across hero, poster and cards is documented with the V5.1 identity comparison (`v51-identity-comparison.jpg`).
- Mock data only; product cards are non-interactive (no PDPs yet).
- No search/account/cart controls — Phase 2+ features.
- Sample contact email in footer is a placeholder, not a real inbox.
- Raw generated PNGs are kept in `public/images/products/raw/` for provenance; they are not served by the site. The transfer ZIP excludes `node_modules`, `.next`, `.git` and `.env*` (raws and research captures are included in the V5.1+ ZIPs for provenance).
