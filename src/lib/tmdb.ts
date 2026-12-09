import { CURATED_BY_TMDB_ID } from "@/data/curated-movies";
import { enrichMovie } from "@/lib/scoring";
import {
  EnrichedMovie,
  MovieBase,
  PosterMotif,
  PosterPalette,
  RegionGroup,
} from "@/types/movie";

const TMDB_API_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

const TMDB_GENRE_MAP: Record<number, string> = {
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
  28: "动作",
  12: "冒险",
  27: "恐怖",
};

const PALETTES: PosterPalette[] = [
  {
    bg: "#0D1518",
    surface: "#182429",
    accent: "#E5A93C",
    secondary: "#5EEAD4",
    glow: "rgba(229, 169, 60, 0.28)",
  },
  {
    bg: "#170C08",
    surface: "#2B140C",
    accent: "#F07B3F",
    secondary: "#EA5455",
    glow: "rgba(240, 123, 63, 0.30)",
  },
  {
    bg: "#091722",
    surface: "#12293B",
    accent: "#38BDF8",
    secondary: "#FBBF24",
    glow: "rgba(56, 189, 248, 0.28)",
  },
  {
    bg: "#12091A",
    surface: "#231233",
    accent: "#C084FC",
    secondary: "#F59E0B",
    glow: "rgba(192, 132, 252, 0.28)",
  },
  {
    bg: "#0B1611",
    surface: "#14261E",
    accent: "#34D399",
    secondary: "#FBBF24",
    glow: "rgba(52, 211, 153, 0.26)",
  },
];

const MOTIFS: PosterMotif[] = [
  "moonlight",
  "neon-rain",
  "stairs",
  "horizon",
  "eclipse",
  "window",
  "curtain",
  "prism",
  "waves",
  "spiral",
];

export interface ExternalCredentials {
  tmdbToken?: string;
  tmdbApiKey?: string;
  omdbApiKey?: string;
}

export function resolveCredentials(headers?: Headers): ExternalCredentials {
  const headerToken = headers?.get("x-tmdb-token")?.trim() || "";
  const headerOmdb = headers?.get("x-omdb-key")?.trim() || "";

  // Allow user to paste either a v4 Bearer token (JWT-like, length > 45) or v3 API key in the single UI input
  let tmdbToken = process.env.TMDB_READ_ACCESS_TOKEN?.trim() || "";
  let tmdbApiKey = process.env.TMDB_API_KEY?.trim() || "";

  if (headerToken) {
    if (headerToken.length > 45 || headerToken.includes(".")) {
      tmdbToken = headerToken;
      tmdbApiKey = "";
    } else {
      tmdbApiKey = headerToken;
      tmdbToken = "";
    }
  }

  const omdbApiKey = headerOmdb || process.env.OMDB_API_KEY?.trim() || "";

  return {
    tmdbToken: tmdbToken || undefined,
    tmdbApiKey: tmdbApiKey || undefined,
    omdbApiKey: omdbApiKey || undefined,
  };
}

export function hasTmdbCredentials(creds: ExternalCredentials): boolean {
  return Boolean(creds.tmdbToken || creds.tmdbApiKey);
}

interface TmdbListItem {
  id: number;
  title?: string;
  original_title?: string;
  release_date?: string;
  overview?: string;
  genre_ids?: number[];
  original_language?: string;
  vote_average?: number;
  vote_count?: number;
  popularity?: number;
  poster_path?: string | null;
  backdrop_path?: string | null;
}

interface TmdbDetailItem extends TmdbListItem {
  runtime?: number;
  tagline?: string;
  imdb_id?: string | null;
  genres?: { id: number; name: string }[];
  production_countries?: { iso_3166_1: string; name: string }[];
  spoken_languages?: { english_name?: string; name?: string }[];
  credits?: {
    cast?: { name: string }[];
    crew?: { name: string; job: string }[];
  };
}

interface OmdbResponse {
  Response: "True" | "False";
  imdbRating?: string;
  imdbVotes?: string;
  Metascore?: string;
  Ratings?: { Source: string; Value: string }[];
  Awards?: string;
}

async function tmdbFetch<T>(
  path: string,
  params: Record<string, string>,
  creds: ExternalCredentials
): Promise<T | null> {
  if (!hasTmdbCredentials(creds)) return null;

  const url = new URL(`${TMDB_API_BASE}${path}`);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }
  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (creds.tmdbToken) {
    headers.Authorization = `Bearer ${creds.tmdbToken}`;
  } else if (creds.tmdbApiKey) {
    url.searchParams.set("api_key", creds.tmdbApiKey);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
    const res = await fetch(url.toString(), {
      headers,
      signal: controller.signal,
      next: { revalidate: 1800 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function testTmdbConnection(
  creds: ExternalCredentials
): Promise<boolean> {
  const data = await tmdbFetch<{ images?: unknown }>(
    "/configuration",
    {},
    creds
  );
  return Boolean(data && data.images);
}

function inferRegionFromLanguage(lang?: string): RegionGroup {
  switch (lang) {
    case "zh":
    case "cn":
    case "yue":
      return "华语";
    case "ja":
      return "日本";
    case "ko":
      return "韩国";
    case "fr":
    case "de":
    case "it":
    case "es":
    case "da":
    case "no":
    case "sv":
    case "pl":
    case "ru":
    case "nl":
      return "欧洲";
    case "en":
      return "北美";
    default:
      return "其他地区";
  }
}

function formatVotesCompact(count?: number): string | undefined {
  if (!count || count <= 0) return undefined;
  if (count >= 10000) return `${(count / 10000).toFixed(1)}万`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return String(count);
}

function estimateExposureFromTmdb(voteCount = 0, popularity = 0): number {
  const voteFactor = Math.min(75, Math.log10(Math.max(10, voteCount)) * 18);
  const popFactor = Math.min(25, popularity * 0.4);
  return Math.round(Math.max(12, Math.min(98, voteFactor + popFactor)));
}

export function mapTmdbListItemToMovie(item: TmdbListItem): EnrichedMovie {
  // If we have this film in our curated baseline, upgrade it with live TMDB poster/backdrop & score!
  const curated = CURATED_BY_TMDB_ID.get(item.id);
  const posterUrl = item.poster_path
    ? `${TMDB_IMAGE_BASE}/w500${item.poster_path}`
    : null;
  const backdropUrl = item.backdrop_path
    ? `${TMDB_IMAGE_BASE}/w1280${item.backdrop_path}`
    : null;

  if (curated) {
    const updated: MovieBase = {
      ...curated,
      posterUrl: posterUrl ?? curated.posterUrl,
      backdropUrl: backdropUrl ?? curated.backdropUrl,
      ratings: {
        ...curated.ratings,
        tmdb: {
          value: item.vote_average
            ? Number(item.vote_average.toFixed(1))
            : curated.ratings.tmdb.value,
          votes: formatVotesCompact(item.vote_count) ?? curated.ratings.tmdb.votes,
          voteCount: item.vote_count ?? curated.ratings.tmdb.voteCount,
          source: "live",
        },
      },
      dataOrigin: "tmdb",
    };
    return enrichMovie(updated);
  }

  const year = item.release_date
    ? Number.parseInt(item.release_date.slice(0, 4), 10) || 2024
    : 2024;
  const genres =
    item.genre_ids
      ?.map((gid) => TMDB_GENRE_MAP[gid])
      .filter((g): g is string => Boolean(g)) ?? [];
  const palette = PALETTES[item.id % PALETTES.length];
  const motif = MOTIFS[item.id % MOTIFS.length];
  const voteAvg = item.vote_average ? Number(item.vote_average.toFixed(1)) : 0;

  const base: MovieBase = {
    id: `tmdb-${item.id}`,
    tmdbId: item.id,
    title: item.title || item.original_title || "未命名影片",
    originalTitle: item.original_title || item.title || "",
    year,
    runtime: 115,
    region: inferRegionFromLanguage(item.original_language),
    countries: [inferRegionFromLanguage(item.original_language)],
    languages: [item.original_language?.toUpperCase() || "原声"],
    genres: genres.length > 0 ? genres.slice(0, 3) : ["剧情"],
    director: "点击详情加载主创",
    cast: [],
    tagline: item.overview
      ? item.overview.slice(0, 52) + (item.overview.length > 52 ? "…" : "")
      : "来自 TMDB 全球实时电影库的精选条目。",
    synopsis:
      item.overview ||
      "暂缺中文简介，已接入 TMDB 实时评分与海报信息，点击可查看主创与跨平台检索链接。",
    curatorNote:
      voteAvg >= 7.6 && (item.vote_count ?? 0) < 2500
        ? "TMDB 实时雷达捕获的高分低曝光遗珠：评价人数相对克制但均分亮眼，值得加入待看清单进一步发掘。"
        : "来自 TMDB 全网实时片库的同步条目，配置 OMDb Key 后可在详情页自动拉取 IMDb、烂番茄与 Metacritic 实时分。",
    watchContext: "全网实时发掘 · 适合随心探索",
    moods: ["TMDB 实时", voteAvg >= 7.8 ? "高分优选" : "全网热搜"],
    awards: [],
    exposureIndex: estimateExposureFromTmdb(item.vote_count, item.popularity),
    ratings: {
      douban: { value: null },
      imdb: { value: null },
      rottenTomatoes: { value: null },
      tmdb: {
        value: voteAvg > 0 ? voteAvg : null,
        votes: formatVotesCompact(item.vote_count),
        voteCount: item.vote_count,
        source: "live",
      },
      metacritic: { value: null },
    },
    posterUrl,
    backdropUrl,
    palette,
    motif,
    dataOrigin: "tmdb",
  };

  return enrichMovie(base);
}

export async function searchTmdbMovies(
  query: string,
  creds: ExternalCredentials
): Promise<EnrichedMovie[]> {
  const data = await tmdbFetch<{ results?: TmdbListItem[] }>(
    "/search/movie",
    {
      query,
      language: "zh-CN",
      include_adult: "false",
      page: "1",
    },
    creds
  );
  if (!data?.results) return [];
  return data.results
    .filter((item) => (item.vote_count ?? 0) >= 15 || Boolean(item.poster_path))
    .slice(0, 18)
    .map(mapTmdbListItemToMovie);
}

export async function discoverTmdbHiddenGems(
  creds: ExternalCredentials
): Promise<EnrichedMovie[]> {
  const data = await tmdbFetch<{ results?: TmdbListItem[] }>(
    "/discover/movie",
    {
      language: "zh-CN",
      include_adult: "false",
      sort_by: "vote_average.desc",
      "vote_average.gte": "7.5",
      "vote_count.gte": "150",
      "vote_count.lte": "3000",
      page: "1",
    },
    creds
  );
  if (!data?.results) return [];
  return data.results.slice(0, 18).map(mapTmdbListItemToMovie);
}

export async function discoverTmdbTopRated(
  creds: ExternalCredentials
): Promise<EnrichedMovie[]> {
  const data = await tmdbFetch<{ results?: TmdbListItem[] }>(
    "/movie/top_rated",
    {
      language: "zh-CN",
      page: "1",
    },
    creds
  );
  if (!data?.results) return [];
  return data.results.slice(0, 18).map(mapTmdbListItemToMovie);
}

async function fetchOmdbByImdbId(
  imdbId: string,
  omdbApiKey: string
): Promise<OmdbResponse | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const url = `https://www.omdbapi.com/?i=${encodeURIComponent(
      imdbId
    )}&apikey=${encodeURIComponent(omdbApiKey)}`;
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as OmdbResponse;
    if (data.Response !== "True") return null;
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchTmdbMovieDetail(
  tmdbId: number,
  creds: ExternalCredentials
): Promise<EnrichedMovie | null> {
  const detail = await tmdbFetch<TmdbDetailItem>(
    `/movie/${tmdbId}`,
    {
      language: "zh-CN",
      append_to_response: "credits",
    },
    creds
  );
  if (!detail) return null;

  const curated = CURATED_BY_TMDB_ID.get(tmdbId);
  const directors =
    detail.credits?.crew
      ?.filter((c) => c.job === "Director")
      .map((c) => c.name)
      .slice(0, 2) ?? [];
  const cast = detail.credits?.cast?.slice(0, 5).map((c) => c.name) ?? [];
  const posterUrl = detail.poster_path
    ? `${TMDB_IMAGE_BASE}/w500${detail.poster_path}`
    : curated?.posterUrl ?? null;
  const backdropUrl = detail.backdrop_path
    ? `${TMDB_IMAGE_BASE}/w1280${detail.backdrop_path}`
    : curated?.backdropUrl ?? null;

  let imdbScore = curated?.ratings.imdb ?? { value: null };
  let rtScore = curated?.ratings.rottenTomatoes ?? { value: null };
  let mtcScore = curated?.ratings.metacritic ?? { value: null };
  let dataOrigin: MovieBase["dataOrigin"] = "tmdb";

  const imdbId = detail.imdb_id || curated?.imdbId;
  if (imdbId && creds.omdbApiKey) {
    const omdb = await fetchOmdbByImdbId(imdbId, creds.omdbApiKey);
    if (omdb) {
      dataOrigin = "tmdb+omdb";
      const parsedImdb = Number.parseFloat(omdb.imdbRating || "");
      if (!Number.isNaN(parsedImdb) && parsedImdb > 0) {
        imdbScore = {
          value: parsedImdb,
          votes: omdb.imdbVotes && omdb.imdbVotes !== "N/A" ? omdb.imdbVotes : undefined,
          source: "live",
        };
      }
      const rtEntry = omdb.Ratings?.find((r) => r.Source === "Rotten Tomatoes");
      if (rtEntry?.Value) {
        const parsedRt = Number.parseInt(rtEntry.Value.replace("%", ""), 10);
        if (!Number.isNaN(parsedRt)) {
          rtScore = { value: parsedRt, source: "live" };
        }
      }
      const parsedMtc = Number.parseInt(omdb.Metascore || "", 10);
      if (!Number.isNaN(parsedMtc) && parsedMtc > 0) {
        mtcScore = { value: parsedMtc, source: "live" };
      }
    }
  }

  if (curated) {
    return enrichMovie({
      ...curated,
      imdbId: imdbId ?? curated.imdbId,
      posterUrl,
      backdropUrl,
      ratings: {
        ...curated.ratings,
        imdb: imdbScore,
        rottenTomatoes: rtScore,
        metacritic: mtcScore,
        tmdb: {
          value: detail.vote_average
            ? Number(detail.vote_average.toFixed(1))
            : curated.ratings.tmdb.value,
          votes: formatVotesCompact(detail.vote_count) ?? curated.ratings.tmdb.votes,
          voteCount: detail.vote_count ?? curated.ratings.tmdb.voteCount,
          source: "live",
        },
      },
      dataOrigin,
    });
  }

  const year = detail.release_date
    ? Number.parseInt(detail.release_date.slice(0, 4), 10) || 2024
    : 2024;
  const genres =
    detail.genres?.map((g) => TMDB_GENRE_MAP[g.id] || g.name).slice(0, 3) ?? ["剧情"];
  const palette = PALETTES[detail.id % PALETTES.length];
  const motif = MOTIFS[detail.id % MOTIFS.length];

  return enrichMovie({
    id: `tmdb-${detail.id}`,
    tmdbId: detail.id,
    imdbId: imdbId ?? undefined,
    title: detail.title || detail.original_title || "未命名影片",
    originalTitle: detail.original_title || detail.title || "",
    year,
    runtime: detail.runtime || 115,
    region: inferRegionFromLanguage(detail.original_language),
    countries: detail.production_countries?.map((c) => c.name).slice(0, 2) || [
      inferRegionFromLanguage(detail.original_language),
    ],
    languages: detail.spoken_languages
      ?.map((l) => l.name || l.english_name || "")
      .filter(Boolean)
      .slice(0, 2) || ["原声"],
    genres,
    director: directors.join(" / ") || "未知导演",
    cast,
    tagline:
      detail.tagline ||
      (detail.overview ? detail.overview.slice(0, 60) : "全网实时影库精选影片"),
    synopsis: detail.overview || "暂缺详细中文剧情介绍。",
    curatorNote:
      dataOrigin === "tmdb+omdb"
        ? "已实时拉取 TMDB 与 OMDb 多平台评分数据，可结合五维雷达与分歧诊断判断是否符合你的观影口味。"
        : "已同步 TMDB 实时影片与主创数据。在右上角“数据源配置”中补充 OMDb Key，即可解锁 IMDb / 烂番茄 / Metacritic 实时雷达补全。",
    watchContext: "全网实时发掘 · 适合沉浸探索",
    moods: ["TMDB 实时", ...genres.slice(0, 2)],
    awards: [],
    exposureIndex: estimateExposureFromTmdb(detail.vote_count, detail.popularity),
    ratings: {
      douban: { value: null },
      imdb: imdbScore,
      rottenTomatoes: rtScore,
      tmdb: {
        value: detail.vote_average ? Number(detail.vote_average.toFixed(1)) : null,
        votes: formatVotesCompact(detail.vote_count),
        voteCount: detail.vote_count,
        source: "live",
      },
      metacritic: mtcScore,
    },
    posterUrl,
    backdropUrl,
    palette,
    motif,
    dataOrigin,
  });
}
