import { NextRequest, NextResponse } from "next/server";
import { CURATED_MOVIES } from "@/data/curated-movies";
import {
  discoverTmdbHiddenGems,
  discoverTmdbTopRated,
  hasTmdbCredentials,
  resolveCredentials,
  searchTmdbMovies,
} from "@/lib/tmdb";
import { ApiMoviesResponse, EnrichedMovie } from "@/types/movie";

function matchesDecade(year: number, decade: string): boolean {
  if (!decade || decade === "全部年代") return true;
  if (decade === "2020s") return year >= 2020;
  if (decade === "2010s") return year >= 2010 && year <= 2019;
  if (decade === "2000s") return year >= 2000 && year <= 2009;
  if (decade === "1990s") return year >= 1990 && year <= 1999;
  if (decade === "经典老片(<1990)") return year < 1990;
  return true;
}

function filterAndSort(
  movies: EnrichedMovie[],
  {
    query,
    genre,
    region,
    decade,
    minScore,
    sortBy,
  }: {
    query: string;
    genre: string;
    region: string;
    decade: string;
    minScore: number;
    sortBy: string;
  }
): EnrichedMovie[] {
  const q = query.trim().toLowerCase();

  const filtered = movies.filter((m) => {
    if (q) {
      const hay = [
        m.title,
        m.originalTitle,
        m.director,
        ...m.cast,
        ...m.genres,
        ...m.moods,
        m.tagline,
        m.curatorNote,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (genre && genre !== "全部类型" && !m.genres.includes(genre)) {
      return false;
    }
    if (region && region !== "全部地区" && m.region !== region) {
      return false;
    }
    if (!matchesDecade(m.year, decade)) {
      return false;
    }
    if (minScore > 0 && m.metrics.consensusScore < minScore) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case "consensus":
      sorted.sort((a, b) => b.metrics.consensusScore - a.metrics.consensusScore);
      break;
    case "divergence":
      sorted.sort((a, b) => b.metrics.divergenceIndex - a.metrics.divergenceIndex);
      break;
    case "douban":
      sorted.sort(
        (a, b) => (b.ratings.douban.value ?? 0) - (a.ratings.douban.value ?? 0)
      );
      break;
    case "imdb":
      sorted.sort(
        (a, b) => (b.ratings.imdb.value ?? 0) - (a.ratings.imdb.value ?? 0)
      );
      break;
    case "newest":
      sorted.sort((a, b) => b.year - a.year);
      break;
    case "hidden-gem":
    default:
      sorted.sort((a, b) => b.metrics.hiddenGemScore - a.metrics.hiddenGemScore);
      break;
  }

  return sorted;
}

function mergeMovies(
  primary: EnrichedMovie[],
  secondary: EnrichedMovie[]
): EnrichedMovie[] {
  const map = new Map<string, EnrichedMovie>();
  const seenTmdb = new Set<number>();

  for (const m of primary) {
    map.set(m.id, m);
    if (m.tmdbId) seenTmdb.add(m.tmdbId);
  }
  for (const m of secondary) {
    if (m.tmdbId && seenTmdb.has(m.tmdbId)) continue;
    if (!map.has(m.id)) {
      map.set(m.id, m);
      if (m.tmdbId) seenTmdb.add(m.tmdbId);
    }
  }
  return Array.from(map.values());
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const query = sp.get("q") || "";
  const genre = sp.get("genre") || "全部类型";
  const region = sp.get("region") || "全部地区";
  const decade = sp.get("decade") || "全部年代";
  const minScore = Number.parseFloat(sp.get("minScore") || "0") || 0;
  const sortBy = sp.get("sortBy") || "hidden-gem";
  const mode = sp.get("mode") || "discover";

  const creds = resolveCredentials(request.headers);
  const tmdbConfigured = hasTmdbCredentials(creds);
  const omdbConfigured = Boolean(creds.omdbApiKey);

  let pool: EnrichedMovie[] = CURATED_MOVIES;
  let source: ApiMoviesResponse["source"] = "curated";
  let notice: string | undefined;

  if (tmdbConfigured) {
    try {
      let liveResults: EnrichedMovie[] = [];
      if (query.trim()) {
        liveResults = await searchTmdbMovies(query.trim(), creds);
      } else if (mode === "hidden-gems") {
        liveResults = await discoverTmdbHiddenGems(creds);
      } else {
        liveResults = await discoverTmdbTopRated(creds);
      }

      if (liveResults.length > 0) {
        // Put live TMDB hits first for search, or merge cleanly for discovery
        pool = query.trim()
          ? mergeMovies(liveResults, CURATED_MOVIES)
          : mergeMovies(
              liveResults.filter((m) => CURATED_MOVIES.some((c) => c.tmdbId === m.tmdbId)),
              mergeMovies(CURATED_MOVIES, liveResults)
            );
        source = query.trim() ? "tmdb" : "hybrid";
      } else {
        notice = "TMDB 实时查询未返回结果，已自动回退到内置精选片库。";
      }
    } catch {
      notice = "TMDB 接口暂时不可达，已无缝切换至内置严选片库。";
    }
  }

  const movies = filterAndSort(pool, {
    query: source === "tmdb" ? "" : query,
    genre,
    region,
    decade,
    minScore,
    sortBy,
  });

  const payload: ApiMoviesResponse = {
    movies,
    source,
    tmdbConfigured,
    omdbConfigured,
    total: movies.length,
    notice,
  };

  return NextResponse.json(payload);
}
