#!/usr/bin/env node
/**
 * CineRadar Lightweight Scheduled Sync Script (Node 24 + built-in node:sqlite)
 * Usage:
 *   pnpm run sync:tmdb
 *   # Or run via cron (e.g. every day at 04:00):
 *   # 0 4 * * * cd /path/to/movies && node scripts/sync-tmdb.mjs >> data/sync.log 2>&1
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const ROOT = process.cwd();
const DB_DIR = path.join(ROOT, "data");
const DB_PATH = path.join(DB_DIR, "cineradar.db");

function loadEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const TMDB_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN?.trim() || "";
const TMDB_API_KEY = process.env.TMDB_API_KEY?.trim() || "";
const OMDB_API_KEY = process.env.OMDB_API_KEY?.trim() || "";

const TMDB_GENRE_MAP = {
  18: "剧情",
  9648: "悬疑",
  10749: "爱情",
  80: "犯罪",
  53: "惊悚",
  878: "科幻",
  16: "动画",
  14: "奇幻",
  36: "历史",
  35: "喜剧",
  10752: "战争",
  99: "纪录片",
};

function inferRegion(lang) {
  if (["zh", "cn", "yue"].includes(lang)) return "华语";
  if (lang === "ja") return "日本";
  if (lang === "ko") return "韩国";
  if (["fr", "de", "it", "es", "da", "no", "sv", "pl", "ru", "nl", "ro", "hu"].includes(lang)) {
    return "欧洲";
  }
  if (lang === "en") return "北美";
  return "其他地区";
}

function selectSingleTmdbTrailer(videos) {
  if (!Array.isArray(videos) || videos.length === 0) return null;
  const valid = videos.filter(
    (v) => v.key && (v.site === "YouTube" || v.site === "Vimeo")
  );
  if (valid.length === 0) return null;

  const score = (v) => {
    let s = 0;
    const t = (v.type || "").toLowerCase();
    if (t === "trailer") s += 50;
    else if (t === "teaser") s += 20;
    if (v.official) s += 30;
    if (v.iso_639_1 === "zh") s += 18;
    else if (v.iso_639_1 === "en") s += 8;
    if ((v.size || 0) >= 1080) s += 10;
    return s;
  };

  valid.sort((a, b) => score(b) - score(a));
  const best = valid[0];
  const provider = best.site === "Vimeo" ? "vimeo" : "youtube";
  return {
    provider,
    videoId: best.key,
    title: best.name || "Official Trailer",
    label: best.official ? "Official Trailer" : "Trailer",
    official: Boolean(best.official),
    type: (best.type || "").toLowerCase() === "teaser" ? "teaser" : "official",
    watchUrl:
      provider === "vimeo"
        ? `https://vimeo.com/${best.key}`
        : `https://www.youtube.com/watch?v=${best.key}`,
    embedUrl:
      provider === "vimeo"
        ? `https://player.vimeo.com/video/${best.key}`
        : `https://www.youtube-nocookie.com/embed/${best.key}?rel=0&modestbranding=1`,
    dedupedFromCount: valid.length,
  };
}

async function tmdbGet(endpoint, params = {}) {
  const url = new URL(`https://api.themoviedb.org/3${endpoint}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const headers = { Accept: "application/json" };
  if (TMDB_TOKEN) headers.Authorization = `Bearer ${TMDB_TOKEN}`;
  else url.searchParams.set("api_key", TMDB_API_KEY);

  const res = await fetch(url.toString(), { headers });
  if (!res.ok) throw new Error(`TMDB HTTP ${res.status} on ${endpoint}`);
  return res.json();
}

async function omdbGet(imdbId) {
  if (!OMDB_API_KEY || !imdbId) return null;
  try {
    const res = await fetch(
      `https://www.omdbapi.com/?i=${encodeURIComponent(imdbId)}&apikey=${encodeURIComponent(OMDB_API_KEY)}`
    );
    const data = await res.json();
    return data.Response === "True" ? data : null;
  } catch {
    return null;
  }
}

async function main() {
  fs.mkdirSync(DB_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec(`PRAGMA journal_mode = WAL;`);

  if (!TMDB_TOKEN && !TMDB_API_KEY) {
    console.log(
      "[CineRadar Sync] 未检测到 TMDB_READ_ACCESS_TOKEN 或 TMDB_API_KEY（可在 .env.local 配置）。"
    );
    const row = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='movies'"
      )
      .get();
    if (row) {
      const count = db.prepare("SELECT COUNT(*) as c FROM movies").get();
      console.log(
        `[CineRadar Sync] 本地 SQLite 数据库当前已持久化 ${count.c} 部电影（${DB_PATH}）。`
      );
    }
    db.close();
    return;
  }

  console.log("[CineRadar Sync] 开始从 TMDB 拉取近期高分冷门佳片...");
  const [hiddenGems, recentGems] = await Promise.all([
    tmdbGet("/discover/movie", {
      language: "zh-CN",
      include_adult: "false",
      sort_by: "vote_average.desc",
      "vote_average.gte": "7.6",
      "vote_count.gte": "180",
      "vote_count.lte": "3500",
      page: "1",
    }),
    tmdbGet("/discover/movie", {
      language: "zh-CN",
      include_adult: "false",
      sort_by: "vote_average.desc",
      "primary_release_date.gte": "2023-01-01",
      "vote_average.gte": "7.5",
      "vote_count.gte": "120",
      page: "1",
    }),
  ]);

  const rawMap = new Map();
  for (const item of [
    ...(hiddenGems.results || []),
    ...(recentGems.results || []),
  ]) {
    if (item?.id) rawMap.set(item.id, item);
  }
  const list = Array.from(rawMap.values()).slice(0, 24);
  console.log(`[CineRadar Sync] 获取到 ${list.length} 部候选影片，正在拉取详情并落库...`);

  const upsertStmt = db.prepare(`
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
      poster_url = COALESCE(excluded.poster_url, movies.poster_url),
      backdrop_url = COALESCE(excluded.backdrop_url, movies.backdrop_url),
      trailer_json = COALESCE(excluded.trailer_json, movies.trailer_json),
      ratings_json = excluded.ratings_json,
      consensus_score = excluded.consensus_score,
      hidden_gem_score = excluded.hidden_gem_score,
      updated_at = excluded.updated_at
  `);

  let upserted = 0;
  for (const item of list) {
    const existingByTmdb = db
      .prepare("SELECT id FROM movies WHERE tmdb_id = ?")
      .get(item.id);
    if (existingByTmdb) continue;

    const detail = await tmdbGet(`/movie/${item.id}`, {
      language: "zh-CN",
      append_to_response: "credits,videos",
      include_video_language: "zh,en,ja,ko,fr,null",
    });

    const directors = (detail.credits?.crew || [])
      .filter((c) => c.job === "Director")
      .slice(0, 2);
    const castList = (detail.credits?.cast || []).slice(0, 8);
    const trailer = selectSingleTmdbTrailer(detail.videos?.results);
    const omdb = await omdbGet(detail.imdb_id);

    const tmdbVal = detail.vote_average
      ? Number(detail.vote_average.toFixed(1))
      : 7.5;
    const imdbVal = omdb?.imdbRating ? Number.parseFloat(omdb.imdbRating) : null;
    const rtRaw = omdb?.Ratings?.find((r) => r.Source === "Rotten Tomatoes")?.Value;
    const rtVal = rtRaw ? Number.parseInt(rtRaw.replace("%", ""), 10) : null;
    const mtcVal =
      omdb?.Metascore && omdb.Metascore !== "N/A"
        ? Number.parseInt(omdb.Metascore, 10)
        : null;

    const scoresTen = [
      tmdbVal,
      imdbVal && !Number.isNaN(imdbVal) ? imdbVal : null,
      rtVal ? rtVal / 10 : null,
      mtcVal ? mtcVal / 10 : null,
    ].filter((v) => v !== null);
    const consensus = Number(
      (scoresTen.reduce((a, b) => a + b, 0) / Math.max(1, scoresTen.length)).toFixed(2)
    );
    const exposure = Math.round(
      Math.max(15, Math.min(95, Math.log10(Math.max(10, detail.vote_count || 100)) * 20))
    );
    const hiddenGem = Math.round(
      Math.min(98, Math.max(40, (consensus - 6.6) * 20 + (100 - exposure) * 0.45))
    );
    const region = inferRegion(detail.original_language);
    const genres = (detail.genres || [])
      .map((g) => TMDB_GENRE_MAP[g.id] || g.name)
      .slice(0, 3);

    upsertStmt.run(
      `tmdb-${detail.id}`,
      detail.id,
      detail.imdb_id || null,
      detail.title || detail.original_title || "未命名影片",
      detail.original_title || detail.title || "",
      Number.parseInt((detail.release_date || "2024").slice(0, 4), 10) || 2024,
      detail.runtime || 112,
      region,
      JSON.stringify(
        (detail.production_countries || []).map((c) => c.name).slice(0, 2)
      ),
      JSON.stringify([detail.original_language?.toUpperCase() || "原声"]),
      JSON.stringify(genres.length ? genres : ["剧情"]),
      directors.map((d) => d.name).join(" / ") || "未知导演",
      JSON.stringify(
        directors.map((d) => ({
          name: d.name,
          role: "director",
          profileUrl: d.profile_path
            ? `https://image.tmdb.org/t/p/w185${d.profile_path}`
            : null,
        }))
      ),
      JSON.stringify(castList.map((c) => c.name)),
      JSON.stringify(
        castList.map((c) => ({
          name: c.name,
          role: "actor",
          character: c.character || undefined,
          profileUrl: c.profile_path
            ? `https://image.tmdb.org/t/p/w185${c.profile_path}`
            : null,
        }))
      ),
      detail.tagline || (detail.overview || "").slice(0, 60),
      detail.overview || "来自 TMDB 定时同步的高分冷门佳作。",
      "由 CineRadar 定时同步任务从 TMDB 全网高分低曝光池捕获入库，欢迎结合五平台雷达发掘。",
      "全网增量发掘 · 适合探索未知惊喜",
      JSON.stringify(["TMDB 同步", "高分冷门"]),
      JSON.stringify([]),
      exposure,
      JSON.stringify({
        douban: { value: null },
        imdb: { value: imdbVal || null, source: imdbVal ? "live" : undefined },
        rottenTomatoes: { value: rtVal || null, source: rtVal ? "live" : undefined },
        tmdb: { value: tmdbVal, voteCount: detail.vote_count, source: "live" },
        metacritic: { value: mtcVal || null, source: mtcVal ? "live" : undefined },
      }),
      detail.poster_path
        ? `https://image.tmdb.org/t/p/w500${detail.poster_path}`
        : null,
      detail.backdrop_path
        ? `https://image.tmdb.org/t/p/w1280${detail.backdrop_path}`
        : null,
      trailer ? JSON.stringify(trailer) : null,
      JSON.stringify({
        bg: "#0D1518",
        surface: "#182429",
        accent: "#E5A93C",
        secondary: "#5EEAD4",
        glow: "rgba(229, 169, 60, 0.28)",
      }),
      "moonlight",
      omdb ? "tmdb+omdb" : "tmdb",
      0,
      consensus,
      0,
      hiddenGem,
      null,
      imdbVal || null,
      new Date().toISOString()
    );
    upserted++;
  }

  db.prepare(
    "INSERT INTO sync_runs (source, status, fetched_count, upserted_count, message, created_at) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(
    OMDB_API_KEY ? "tmdb+omdb-cli" : "tmdb-cli",
    "success",
    list.length,
    upserted,
    `CLI 定时同步拉取 ${list.length} 部候选，新增持久化入库 ${upserted} 部影片`,
    new Date().toISOString()
  );

  console.log(`[CineRadar Sync] 同步完成！新增落库 ${upserted} 部影片。`);
  db.close();
}

main().catch((err) => {
  console.error("[CineRadar Sync] 同步失败:", err.message);
  process.exit(1);
});
