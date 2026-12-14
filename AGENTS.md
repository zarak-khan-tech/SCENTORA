<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:scentora-delivery-rules -->

## SCENTORA — Mandatory One-ZIP Delivery Rule (PERMANENT — owner directive, 2026-11-13)

Every completed SCENTORA work cycle ends with **exactly ONE downloadable handoff ZIP**, named after the development cycle date — `SCENTORA_HANDOFF_<YYYY-MM-DD>.zip` (e.g. `SCENTORA_HANDOFF_2026-11-13.zip`). It is the single package the owner downloads and uploads for independent review. Never ship multiple ZIPs, loose historical files, or previous versions alongside it. **Never individually present the files inside the package** — no 300+ separate source files, screenshots or documents; if archive creation fails, report the failure explicitly instead of returning hundreds of individual files.

**Structure (always) — the ZIP contains a single top-level `SCENTORA_HANDOFF/` folder holding exactly:**
- `project/` — latest complete application source tree, one copy only.
- `docs/` — current authoritative documentation, one copy of each file.
- `evidence/` — only newly generated screenshots / test evidence from the current cycle. If none are needed, `evidence/README.md` must state exactly: "No new screenshots were required for this documentation-only task. Previous visual evidence has not been re-exported."
- `reports/` — build results, actual test results, change summary, outstanding issues, implementation notes.
- `README_FIRST.md` — what changed, which baseline was used, how to understand the package.
- `MANIFEST.json` — every included file: status (added/modified/unchanged) vs the recorded previous baseline, byte size, SHA-256; records previous baseline version and new version.

**Never include:** previous SCENTORA ZIP archives (V1–V5, V5.1, finalization cycles, prior handoffs) or ZIPs nested inside the new ZIP; historical screenshots already delivered in earlier handoffs / old desktop-mobile captures; duplicate files such as `DATABASE (1).md`, `Hero (1).tsx`, or `(1)`-suffixed images; multiple copies of the same source; old generated reports; temporary exports; `node_modules`; `.next`; build caches; unnecessary raw generated assets; git history or repository backup copies unless specifically requested.

**Always:** keep the source complete (config files, dependency manifests, public assets) so the package is reviewable standalone; provide a change report or patch against the recorded baseline for modified files; never fabricate screenshots or test evidence; use meaningful, consistent filenames and never auto-generated duplicate suffixes; keep one authoritative copy of every document; compress efficiently — aim below 15 MB and identify unusually large files **before** packaging.

**Before delivering:** inspect the complete file listing; verify there are no duplicate files; verify there are no historical nested ZIP archives; verify all expected source files are present; verify checksums; test ZIP integrity (`unzip -t`); confirm the README and MANIFEST accurately describe the package. Present exactly one download link — one development cycle, one clean ZIP, one download, one review.

**History:** previous versions stay in the Z.ai workspace (`/home/z/my-project/archive/`) as backups — they are not deliverables and are never re-exported.

**Workspace layout (owner request, 2026-11-13):** the live SCENTORA working tree and the canonical documentation bundle are kept OUTSIDE the visible download area (currently `/home/z/my-project/work/`). `download/` contains ONLY the single handoff ZIP — the owner must see exactly one downloadable file, never loose source files, screenshots or documents.

<!-- END:scentora-delivery-rules -->
