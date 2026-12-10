import { NextRequest, NextResponse } from "next/server";
import { queryMoviesFromDb, upsertMoviesInDb } from "@/lib/db";
import {
  discoverTmdbHiddenGems,
  discoverTmdbTopRated,
  fetchTmdbPersonFilmography,
  hasTmdbCredentials,
  resolveCredentials,
  searchTmdbMovies,
} from "@/lib/tmdb";
import { ApiMoviesResponse, EnrichedMovie, PersonRole } from "@/types/movie";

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
  const person = sp.get("person") || "";
  const rawRole = sp.get("personRole") || "all";
  const personRole: "all" | PersonRole =
    rawRole === "director" || rawRole === "actor" ? rawRole : "all";

  const creds = resolveCredentials(request.headers);
  const tmdbConfigured = hasTmdbCredentials(creds);
  const omdbConfigured = Boolean(creds.omdbApiKey);

  // Fast indexed query from local SQLite database
  let movies = queryMoviesFromDb({
    query,
    genre,
    region,
    decade,
    minScore,
    sortBy,
    person,
    personRole,
  });

  let source: ApiMoviesResponse["source"] = "curated";
  let notice: string | undefined;

  if (tmdbConfigured) {
    try {
      let liveResults: EnrichedMovie[] = [];
      if (person.trim()) {
        const personData = await fetchTmdbPersonFilmography(person.trim(), creds);
        if (personData) {
          liveResults =
            personRole === "director"
              ? personData.directedMovies
              : personRole === "actor"
                ? personData.actedMovies
                : personData.allMovies;
        }
      } else if (query.trim()) {
        liveResults = await searchTmdbMovies(query.trim(), creds);
      } else if (mode === "hidden-gems") {
        liveResults = await discoverTmdbHiddenGems(creds);
      } else {
        liveResults = await discoverTmdbTopRated(creds);
      }

      if (liveResults.length > 0) {
        // Persist live TMDB discoveries into SQLite so subsequent queries benefit immediately
        upsertMoviesInDb(liveResults);
        movies = mergeMovies(liveResults, movies);
        source = query.trim() || person.trim() ? "tmdb" : "hybrid";
      }
    } catch {
      notice = "TMDB 接口暂时不可达，已无缝切换至本地 SQLite 持久化片库。";
    }
  }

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
