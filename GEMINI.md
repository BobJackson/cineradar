---
description: CineRadar (movies) catalog integrity, multi-source media, and dual-mode build invariants.
---

# CineRadar Workspace Rules

## Catalog & Media Invariants
- Every movie added under `src/data/packs/*.ts` or `src/data/curated-movies.ts` MUST have:
  1. A unique `id` and verified `imdbId`.
  2. A verified local JPEG poster saved at `public/posters/{id}.jpg` (never leave broken or missing local posters).
  3. Verified trailer entries in `src/data/curated-trailers.ts` (Bilibili verified via duration/title check, or YouTube verified via oEmbed) whenever an embeddable official trailer exists; keep strictly ONE primary trailer per film via `selectPrimaryTrailer`.
  4. Country names mapped in `src/data/cinema-atlas.ts` (`ATLAS_REGIONS`) and release years covered by `CINEMA_ERAS` and `CinemaFilmTimeline`.
- Whenever curated metadata or trailer mappings change without changing `CURATED_MOVIES.length`, ensure `SEED_FINGERPRINT` in `src/lib/db.ts` changes so local SQLite auto-upserts.

## Dual-Mode Build & Persistence Invariants
- Keep `src/lib/db.ts` safe for multi-worker Next.js SSG builds (`PRAGMA busy_timeout`, `PRAGMA journal_mode = WAL`, `BEGIN IMMEDIATE`, busy retry).
- Route all root-relative static asset paths through `withBasePath()` (`src/lib/assets.ts`) and guard client `/api/*` fetches behind `IS_STATIC_EXPORT` so GitHub Pages static deployment never emits 404s.
- Stop any running `next dev` server before running builds; verify `pnpm run lint`, `pnpm run build:pages`, and `pnpm run build` before pushing to `main`.
