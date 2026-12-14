# REFERENCE-AUDIT-V5.1 — Real reverse-engineering of official luxury references

**Capture date:** 2026-11-10
**Environment:** headless Chromium (Playwright) from the V5.1 sandbox, standard Chrome UA, no protection bypassed.
**Protocol (per brief §3.2):** open exact URL → verify load → identify consent/regional overlay → reject non-essential cookies where a choice exists (never "Accept All") → wait for settle → capture 1440×900 and 390×844 → record FAILED where inaccessible.

## Capture log

| # | Reference | Exact URL | Page/viewport | Valid capture? | Consent/regional handling | Artifact |
|---|---|---|---|---|---|---|
| 1 | Byredo | `https://www.byredo.com/us_en/c/perfume/personal-fragrances/categories/perfumes` | Listing / 1440×900 | **VALID** (clean) | No rejectable banner offered | `research/captures/byredo-desktop.png` |
| 2 | Byredo | same | Listing / 390×844 | VALID top (cookie text wall lower half, no interactive control visible) | none offered | `research/captures/byredo-mobile.png` |
| 3 | Le Labo | `https://www.lelabofragrances.com/eau-de-parfum.html` | Listing / 1440×900 | **VALID** (clean after pass 3) | "Reject" (consent iframe) + "Enter Site" (location gate) clicked — English-language banner remained at bottom in earlier passes | `research/captures/lelabo-desktop.png` |
| 4 | Le Labo | same | Listing / 390×844 | **VALID** (filter row + grid visible) | same as above | `research/captures/lelabo-mobile.png` |
| 5 | Frédéric Malle | `https://www.fredericmalle.com/` | Home / both | **FAILED** — HTTP 403 (bot protection) on both viewports, all passes | none possible | `research/captures/fredericmalle-{desktop,mobile}.png` (error pages, excluded from findings) |
| 6 | Maison Louis Marie | `https://maisonlouismarie.com/collections/perfumes` | Collection / 1440×900 | **PARTIAL** — cookies declined; "Are you in the right place?" region gate not dismissable without shipping-country selection; editorial style visible behind | "Decline" (pass 1), "Preferences → Save preferences" (pass 3) | `research/captures/maisonlouismarie-desktop.png` |
| 7 | Maison Louis Marie | same | Collection / 390×844 | PARTIAL (same region gate) | same | `research/captures/maisonlouismarie-mobile.png` |
| 8 | Diptyque | `https://diptyqueparis.com/en-eu` | Home / 1440×900 | **PARTIAL** — "Continue without Accepting" clicked (reject-equivalent); shipping-destination gate remains; campaign hero + nav visible behind | "Reject All Cookies" not reachable (closed consent widget); "Continue without Accepting" used | `research/captures/diptyque-desktop.png` |
| 9 | Diptyque | same | Home / 390×844 | PARTIAL (same region gate) | same | `research/captures/diptyque-mobile.png` |

Supporting (prior-archive captures supplied by the owner, treated as supplementary, not re-verified):
`ref-MLM-collection-clean.png`, `ref-MLM-collection-grid.png` (Maison Louis Marie collection, from the owner's V5 archive).

Machine-readable logs: `research/capture-log.json` (pass 1), `capture-log-pass2.json`, `capture-log-pass3.json`.

## Observed patterns → SCENTORA adaptation

| Reference | Exact URL | Page/viewport | Valid capture? | Observed pattern | SCENTORA adaptation |
|---|---|---|---|---|---|
| Byredo | `…/categories/perfumes` | Listing / desktop | VALID | Giant serif section heading with live product count ("PERFUMES (79)") followed by a multi-sentence editorial lede; restrained ivory monochrome; tiny uppercase metadata | SCENTORA's `FeaturedCollection` already ships eyebrow → serif title → editorial lede → grid. Verified rather than changed; the lede wording already states range size and intent |
| Byredo | same | Listing / desktop | VALID | Product tiles: image on quiet ground, name / price / size stacked under, no badges shouting | `ProductCard` hierarchy confirmed correct: tier chip only, family · concentration eyebrow, serif name, price + size row. Kept |
| Le Labo | `…/eau-de-parfum.html` | Listing / desktop | VALID | Breadcrumb ("Eau de Parfum") above the section; full-width campaign photograph; "Type ▾ / Clear all" filter row directly above a uniform grid | Breadcrumb-equivalent = our eyebrow; a filter row requires a real catalogue (Phase 2 data layer) — **not adopted** (mock data, §3.5 honesty) |
| Le Labo | same | Listing / mobile 390 | VALID | Sticky shipping strip; compact nav; title + filter row; 2-up mobile grid with legible name/price | Our documented two-column mobile grid (D-112) matches the reference; kept unchanged |
| Le Labo | same | Nav (desktop) | VALID | Category tab row (FINE FRAGRANCES / HOME / BODY–HAIR–FACE …) separating catalogue scopes | Navigation taxonomy is a Phase 2 catalogue concern; recorded, not built |
| Diptyque | `…/en-eu` | Home / desktop (PARTIAL) | PARTIAL | Full-bleed campaign hero with ONE quiet CTA ("Enter the dance"); category row directly under slim header | Hero CTA hierarchy already matches (one primary + one quiet secondary); no change |
| Maison Louis Marie | `…/collections/perfumes` | Collection / desktop (PARTIAL + archive captures) | PARTIAL | Dark editorial ground; serif product names; format line ("Eau de Parfum") under name | Size/concentration already in card eyebrow; kept |
| All valid refs | — | — | — | Consent and region gates are prominent; luxury sites keep the page behind them calm and legible | SCENTORA has no such gates in Phase 1 — nothing to do |

## Findings NOT used, and why

- **Frédéric Malle** — 403 on every pass; no content captured, no conclusions drawn from it.
- **Le Labo category tabs, Byredo/MLM/Diptyque nav trees, Diptyque "Type" filters** — require a real catalogue data layer; Phase 1 is mock data (PRD §9). Recorded for Phase 2.
- **Exact colours, spacing values, imagery or markup from any reference** — not copied; SCENTORA's approved ivory/cream/burgundy/espresso/champagne identity is untouched.
- **Diptyque/MLM conclusions beyond the visible strips** — the region gates obscure the product grids; only clearly visible patterns were used.

## Integrity statement

Four of five official sources were actually reached from this environment (Byredo, Le Labo, Maison Louis Marie, Diptyque); one (Frédéric Malle) refused automated access (403) and is recorded as FAILED. Every claimed pattern above is visible in a screenshot file committed alongside this audit. No source HTML/CSS/JS was extracted, no protected asset was copied, no bot protection was bypassed, and no "Accept All" consent was given anywhere.
