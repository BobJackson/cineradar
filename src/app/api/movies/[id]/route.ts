import { NextRequest, NextResponse } from "next/server";
import {
  getAllMoviesFromDb,
  getMovieByIdFromDb,
  upsertMoviesInDb,
} from "@/lib/db";
import { getSimilarMovies } from "@/lib/scoring";
import {
  fetchTmdbMovieDetail,
  hasTmdbCredentials,
  resolveCredentials,
} from "@/lib/tmdb";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const creds = resolveCredentials(request.headers);
  const stored = getMovieByIdFromDb(id);

  let movie = stored ?? null;

  if (id.startsWith("tmdb-")) {
    const tmdbId = Number.parseInt(id.replace("tmdb-", ""), 10);
    if (!Number.isNaN(tmdbId) && hasTmdbCredentials(creds)) {
      const live = await fetchTmdbMovieDetail(tmdbId, creds);
      if (live) {
        movie = live;
        upsertMoviesInDb([live]);
      }
    }
  } else if (stored?.tmdbId && hasTmdbCredentials(creds)) {
    const liveEnriched = await fetchTmdbMovieDetail(stored.tmdbId, creds);
    if (liveEnriched) {
      movie = liveEnriched;
      upsertMoviesInDb([liveEnriched]);
    }
  }

  if (!movie) {
    return NextResponse.json(
      { error: "未找到对应影片条目" },
      { status: 404 }
    );
  }

  const similar = getSimilarMovies(movie, getAllMoviesFromDb(), 4);

  return NextResponse.json({
    movie,
    similar,
    tmdbConfigured: hasTmdbCredentials(creds),
    omdbConfigured: Boolean(creds.omdbApiKey),
  });
}
