import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { movieMatchesPerson } from "@/lib/people";
import { enrichMovie } from "@/lib/scoring";
import {
  EnrichedMovie,
  MovieBase,
  MovieTrailer,
  MultiPlatformRatings,
  PersonCredit,
  PersonRole,
  PosterMotif,
  PosterPalette,
  RegionGroup,
} from "@/types/movie";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "cineradar.db");

// Bump automatically when curated catalog or trailer coverage changes so SQLite auto-upserts
const CURATED_TRAILER_COUNT = CURATED_MOVIES.filter((m) =>
  Boolean(m.trailer)
).length;
const SEED_FINGERPRINT = `curated-v3-${CURATED_MOVIES.length}-t${CURATED_TRAILER_COUNT}`;

let singletonDb: DatabaseSync | null = null;
let seededInProcess = false;

export interface SyncRunRecord {
  id: number;
  source: string;
  status: string;
  fetchedCount: number;
  upsertedCount: number;
  message: string;
  createdAt: string;
}

export interface DbStats {
  engine: string;
  dbPath: string;
  totalMovies: number;
  curatedCount: number;
  syncedCount: number;
  genreCounts: Record<string, number>;
  regionCounts: Record<string, number>;
  lastSyncRuns: SyncRunRecord[];
}

function runWithSqliteBusyRetry<T>(fn: () => T, maxAttempts = 6): T {
  let lastErr: unknown;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (!/database is locked|SQLITE_BUSY/i.test(msg) || attempt === maxAttempts - 1) {
        throw err;
      }
      // Brief synchronous backoff so parallel Next.js build workers serialize cleanly
      const waitMs = 60 * (attempt + 1) + Math.floor(Math.random() * 80);
      try {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, waitMs);
      } catch {
        const end = Date.now() + waitMs;
        while (Date.now() < end) {
          // fallback spin
        }
      }
    }
  }
  throw lastErr;
}

function getDb(): DatabaseSync {
  if (!singletonDb) {
    fs.mkdirSync(DB_DIR, { recursive: true });
    const db = new DatabaseSync(DB_PATH);
    db.exec("PRAGMA busy_timeout = 15000;");
    runWithSqliteBusyRetry(() => {
      db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA synchronous = NORMAL;

      CREATE TABLE IF NOT EXISTS meta (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS movies (
        id TEXT PRIMARY KEY,
        tmdb_id INTEGER,
        imdb_id TEXT,
        title TEXT NOT NULL,
        original_title TEXT NOT NULL,
        year INTEGER NOT NULL,
        runtime INTEGER NOT NULL,
        region TEXT NOT NULL,
        countries_json TEXT NOT NULL,
        languages_json TEXT NOT NULL,
        genres_json TEXT NOT NULL,
        director TEXT NOT NULL,
        director_members_json TEXT,
        cast_json TEXT NOT NULL,
        cast_members_json TEXT,
        tagline TEXT NOT NULL,
        synopsis TEXT NOT NULL,
        curator_note TEXT NOT NULL,
        watch_context TEXT NOT NULL,
        moods_json TEXT NOT NULL,
        awards_json TEXT NOT NULL,
        exposure_index INTEGER NOT NULL,
        ratings_json TEXT NOT NULL,
        poster_url TEXT,
        backdrop_url TEXT,
        trailer_json TEXT,
        palette_json TEXT NOT NULL,
        motif TEXT NOT NULL,
        data_origin TEXT NOT NULL,
        featured INTEGER NOT NULL DEFAULT 0,
        consensus_score REAL NOT NULL,
        divergence_index REAL NOT NULL,
        hidden_gem_score INTEGER NOT NULL,
        douban_score REAL,
        imdb_score REAL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_movies_tmdb_id ON movies(tmdb_id);
      CREATE INDEX IF NOT EXISTS idx_movies_region ON movies(region);
      CREATE INDEX IF NOT EXISTS idx_movies_year ON movies(year);
      CREATE INDEX IF NOT EXISTS idx_movies_consensus ON movies(consensus_score DESC);
      CREATE INDEX IF NOT EXISTS idx_movies_gem ON movies(hidden_gem_score DESC);
      CREATE INDEX IF NOT EXISTS idx_movies_divergence ON movies(divergence_index DESC);

      CREATE TABLE IF NOT EXISTS sync_runs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        source TEXT NOT NULL,
        status TEXT NOT NULL,
        fetched_count INTEGER NOT NULL DEFAULT 0,
        upserted_count INTEGER NOT NULL DEFAULT 0,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
    });
    singletonDb = db;
  }

  if (!seededInProcess) {
    runWithSqliteBusyRetry(() => ensureSeeded(singletonDb!));
    seededInProcess = true;
  }

  return singletonDb;
}

function safeParseJson<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== "string" || !raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function rowToEnrichedMovie(row: Record<string, unknown>): EnrichedMovie {
  const base: MovieBase = {
    id: String(row.id),
    tmdbId: typeof row.tmdb_id === "number" ? row.tmdb_id : undefined,
    imdbId: typeof row.imdb_id === "string" ? row.imdb_id : undefined,
    title: String(row.title),
    originalTitle: String(row.original_title),
    year: Number(row.year),
    runtime: Number(row.runtime),
    region: String(row.region) as RegionGroup,
    countries: safeParseJson<string[]>(row.countries_json, []),
    languages: safeParseJson<string[]>(row.languages_json, []),
    genres: safeParseJson<string[]>(row.genres_json, []),
    director: String(row.director),
    directorMembers: safeParseJson<PersonCredit[] | undefined>(
      row.director_members_json,
      undefined
    ),
    cast: safeParseJson<string[]>(row.cast_json, []),
    castMembers: safeParseJson<PersonCredit[] | undefined>(
      row.cast_members_json,
      undefined
    ),
    tagline: String(row.tagline || ""),
    synopsis: String(row.synopsis || ""),
    curatorNote: String(row.curator_note || ""),
    watchContext: String(row.watch_context || ""),
    moods: safeParseJson<string[]>(row.moods_json, []),
    awards: safeParseJson<string[]>(row.awards_json, []),
    exposureIndex: Number(row.exposure_index ?? 50),
    ratings: safeParseJson<MultiPlatformRatings>(row.ratings_json, {
      douban: { value: null },
      imdb: { value: null },
      rottenTomatoes: { value: null },
      tmdb: { value: null },
      metacritic: { value: null },
    }),
    posterUrl: typeof row.poster_url === "string" ? row.poster_url : null,
    backdropUrl: typeof row.backdrop_url === "string" ? row.backdrop_url : null,
    trailer: safeParseJson<MovieTrailer | null>(row.trailer_json, null),
    palette: safeParseJson<PosterPalette>(row.palette_json, {
      bg: "#0D1518",
      surface: "#182429",
      accent: "#E5A93C",
      secondary: "#5EEAD4",
      glow: "rgba(229, 169, 60, 0.28)",
    }),
    motif: (String(row.motif || "moonlight") as PosterMotif),
    dataOrigin:
      row.data_origin === "tmdb" || row.data_origin === "tmdb+omdb"
        ? row.data_origin
        : "curated",
    featured: Boolean(row.featured),
  };

  return enrichMovie(base);
}

function upsertWithDb(db: DatabaseSync, movies: EnrichedMovie[]): number {
  const stmt = db.prepare(`
    INSERT INTO movies (
      id, tmdb_id, imdb_id, title, original_title, year, runtime, region,
      countries_json, languages_json, genres_json,
      director, director_members_json, cast_json, cast_members_json,
      tagline, synopsis, curator_note, watch_context,
      moods_json, awards_json, exposure_index, ratings_json,
      poster_url, backdrop_url, trailer_json, palette_json, motif,
      data_origin, featured,
      consensus_score, divergence_index, hidden_gem_score, douban_score, imdb_score,
      updated_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?,
      ?, ?, ?, ?, ?,
      ?
    )
    ON CONFLICT(id) DO UPDATE SET
      tmdb_id = COALESCE(excluded.tmdb_id, movies.tmdb_id),
      imdb_id = COALESCE(excluded.imdb_id, movies.imdb_id),
      title = excluded.title,
      original_title = excluded.original_title,
      year = excluded.year,
      runtime = excluded.runtime,
      region = excluded.region,
      countries_json = excluded.countries_json,
      languages_json = excluded.languages_json,
      genres_json = excluded.genres_json,
      director = excluded.director,
      director_members_json = COALESCE(excluded.director_members_json, movies.director_members_json),
      cast_json = excluded.cast_json,
      cast_members_json = COALESCE(excluded.cast_members_json, movies.cast_members_json),
      tagline = excluded.tagline,
      synopsis = excluded.synopsis,
      curator_note = excluded.curator_note,
      watch_context = excluded.watch_context,
      moods_json = excluded.moods_json,
      awards_json = excluded.awards_json,
      exposure_index = excluded.exposure_index,
      ratings_json = excluded.ratings_json,
      poster_url = COALESCE(excluded.poster_url, movies.poster_url),
      backdrop_url = COALESCE(excluded.backdrop_url, movies.backdrop_url),
      trailer_json = COALESCE(excluded.trailer_json, movies.trailer_json),
      palette_json = excluded.palette_json,
      motif = excluded.motif,
      data_origin = excluded.data_origin,
      featured = excluded.featured,
      consensus_score = excluded.consensus_score,
      divergence_index = excluded.divergence_index,
      hidden_gem_score = excluded.hidden_gem_score,
      douban_score = excluded.douban_score,
      imdb_score = excluded.imdb_score,
      updated_at = excluded.updated_at
  `);

  const now = new Date().toISOString();
  let count = 0;

  db.exec("BEGIN IMMEDIATE");
  try {
    for (const m of movies) {
      stmt.run(
        m.id,
        m.tmdbId ?? null,
        m.imdbId ?? null,
        m.title,
        m.originalTitle,
        m.year,
        m.runtime,
        m.region,
        JSON.stringify(m.countries),
        JSON.stringify(m.languages),
        JSON.stringify(m.genres),
        m.director,
        m.directorMembers ? JSON.stringify(m.directorMembers) : null,
        JSON.stringify(m.cast),
        m.castMembers ? JSON.stringify(m.castMembers) : null,
        m.tagline,
        m.synopsis,
        m.curatorNote,
        m.watchContext,
        JSON.stringify(m.moods),
        JSON.stringify(m.awards),
        m.exposureIndex,
        JSON.stringify(m.ratings),
        m.posterUrl ?? null,
        m.backdropUrl ?? null,
        m.trailer ? JSON.stringify(m.trailer) : null,
        JSON.stringify(m.palette),
        m.motif || "moonlight",
        m.dataOrigin || "curated",
        m.featured ? 1 : 0,
        m.metrics.consensusScore,
        m.metrics.divergenceIndex,
        m.metrics.hiddenGemScore,
        m.ratings.douban.value ?? null,
        m.ratings.imdb.value ?? null,
        now
      );
      count++;
    }
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  return count;
}

function ensureSeeded(db: DatabaseSync) {
  const row = db
    .prepare("SELECT value FROM meta WHERE key = 'seed_fingerprint'")
    .get();
  const countRow = db
    .prepare("SELECT COUNT(*) as c FROM movies")
    .get();
  const existingCount = Number(countRow?.c ?? 0);

  if (row?.value === SEED_FINGERPRINT && existingCount >= CURATED_MOVIES.length) {
    return;
  }

  const upserted = upsertWithDb(db, CURATED_MOVIES);
  db.prepare(
    "INSERT INTO meta (key, value) VALUES ('seed_fingerprint', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  ).run(SEED_FINGERPRINT);

  db.prepare(
    "INSERT INTO sync_runs (source, status, fetched_count, upserted_count, message, created_at) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(
    "curated-seed",
    "success",
    CURATED_MOVIES.length,
    upserted,
    `初始化并同步 ${upserted} 部内置严选电影入 SQLite 持久化片库`,
    new Date().toISOString()
  );
}

export function forceReseedCuratedDb(): number {
  const db = getDb();
  const upserted = upsertWithDb(db, CURATED_MOVIES);
  db.prepare(
    "INSERT INTO meta (key, value) VALUES ('seed_fingerprint', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  ).run(SEED_FINGERPRINT);
  recordSyncRun({
    source: "curated-seed",
    status: "success",
    fetchedCount: CURATED_MOVIES.length,
    upsertedCount: upserted,
    message: `手动重建并同步 ${upserted} 部内置严选影片`,
  });
  return upserted;
}

export function upsertMoviesInDb(movies: EnrichedMovie[]): number {
  if (movies.length === 0) return 0;
  const db = getDb();
  return upsertWithDb(db, movies);
}

export function getAllMoviesFromDb(): EnrichedMovie[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT * FROM movies ORDER BY hidden_gem_score DESC, consensus_score DESC, year DESC"
    )
    .all();
  return rows.map(rowToEnrichedMovie);
}

export function getMovieByIdFromDb(id: string): EnrichedMovie | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM movies WHERE id = ?").get(id);
  return row ? rowToEnrichedMovie(row) : null;
}

export function getMovieByTmdbIdFromDb(tmdbId: number): EnrichedMovie | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM movies WHERE tmdb_id = ?").get(tmdbId);
  return row ? rowToEnrichedMovie(row) : null;
}

export interface DbMovieQueryOptions {
  query?: string;
  genre?: string;
  region?: string;
  decade?: string;
  minScore?: number;
  sortBy?: string;
  person?: string;
  personRole?: "all" | PersonRole;
}

export function queryMoviesFromDb(opts: DbMovieQueryOptions = {}): EnrichedMovie[] {
  const db = getDb();
  const where: string[] = [];
  const params: unknown[] = [];

  if (opts.region && opts.region !== "全部地区") {
    where.push("region = ?");
    params.push(opts.region);
  }
  if (opts.genre && opts.genre !== "全部类型") {
    where.push("genres_json LIKE ?");
    params.push(`%"${opts.genre}"%`);
  }
  if (opts.decade && opts.decade !== "全部年代") {
    if (opts.decade === "2020s") where.push("year >= 2020");
    else if (opts.decade === "2010s") where.push("year BETWEEN 2010 AND 2019");
    else if (opts.decade === "2000s") where.push("year BETWEEN 2000 AND 2009");
    else if (opts.decade === "1990s") where.push("year BETWEEN 1990 AND 1999");
    else if (opts.decade === "经典老片(<1990)") where.push("year < 1990");
  }
  if (opts.minScore && opts.minScore > 0) {
    where.push("consensus_score >= ?");
    params.push(opts.minScore);
  }

  let orderBy = "hidden_gem_score DESC, consensus_score DESC";
  switch (opts.sortBy) {
    case "consensus":
      orderBy = "consensus_score DESC, hidden_gem_score DESC";
      break;
    case "divergence":
      orderBy = "divergence_index DESC, consensus_score DESC";
      break;
    case "douban":
      orderBy = "COALESCE(douban_score, 0) DESC, consensus_score DESC";
      break;
    case "imdb":
      orderBy = "COALESCE(imdb_score, 0) DESC, consensus_score DESC";
      break;
    case "newest":
      orderBy = "year DESC, consensus_score DESC";
      break;
  }

  const sql = `SELECT * FROM movies ${
    where.length > 0 ? `WHERE ${where.join(" AND ")}` : ""
  } ORDER BY ${orderBy}`;

  let results = db.prepare(sql).all(...params).map(rowToEnrichedMovie);

  if (opts.person?.trim()) {
    results = results.filter((m) =>
      movieMatchesPerson(m, opts.person!.trim(), opts.personRole ?? "all")
    );
  }

  if (opts.query?.trim()) {
    const q = opts.query.trim().toLowerCase();
    results = results.filter((m) => {
      const hay = [
        m.title,
        m.originalTitle,
        m.director,
        ...m.cast,
        ...m.genres,
        ...m.countries,
        ...m.moods,
        ...m.awards,
        m.tagline,
        m.curatorNote,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  return results;
}

export function recordSyncRun(run: {
  source: string;
  status: "success" | "error" | "skipped";
  fetchedCount: number;
  upsertedCount: number;
  message: string;
}): void {
  const db = getDb();
  db.prepare(
    "INSERT INTO sync_runs (source, status, fetched_count, upserted_count, message, created_at) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(
    run.source,
    run.status,
    run.fetchedCount,
    run.upsertedCount,
    run.message,
    new Date().toISOString()
  );
}

export function getDbStats(): DbStats {
  const db = getDb();
  const rows = db
    .prepare("SELECT data_origin, region, genres_json FROM movies")
    .all();

  let curatedCount = 0;
  let syncedCount = 0;
  const genreCounts: Record<string, number> = {};
  const regionCounts: Record<string, number> = {};

  for (const r of rows) {
    if (r.data_origin === "curated") curatedCount++;
    else syncedCount++;

    const reg = String(r.region || "其他地区");
    regionCounts[reg] = (regionCounts[reg] ?? 0) + 1;

    const genres = safeParseJson<string[]>(r.genres_json, []);
    for (const g of genres) {
      genreCounts[g] = (genreCounts[g] ?? 0) + 1;
    }
  }

  const runRows = db
    .prepare(
      "SELECT id, source, status, fetched_count, upserted_count, message, created_at FROM sync_runs ORDER BY id DESC LIMIT 6"
    )
    .all();

  const lastSyncRuns: SyncRunRecord[] = runRows.map((r) => ({
    id: Number(r.id),
    source: String(r.source),
    status: String(r.status),
    fetchedCount: Number(r.fetched_count ?? 0),
    upsertedCount: Number(r.upserted_count ?? 0),
    message: String(r.message ?? ""),
    createdAt: String(r.created_at ?? ""),
  }));

  return {
    engine: "SQLite 3 (WAL 持久化)",
    dbPath: "data/cineradar.db",
    totalMovies: rows.length,
    curatedCount,
    syncedCount,
    genreCounts,
    regionCounts,
    lastSyncRuns,
  };
}
