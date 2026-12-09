import { NextRequest, NextResponse } from "next/server";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { buildPersonFilmography } from "@/lib/people";
import {
  fetchTmdbPersonFilmography,
  hasTmdbCredentials,
  resolveCredentials,
} from "@/lib/tmdb";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const decodedName = decodeURIComponent(name).trim();
  const creds = resolveCredentials(request.headers);

  if (!decodedName) {
    return NextResponse.json({ error: "缺少影人姓名参数" }, { status: 400 });
  }

  if (hasTmdbCredentials(creds)) {
    const live = await fetchTmdbPersonFilmography(decodedName, creds);
    if (live && live.allMovies.length > 0) {
      return NextResponse.json({
        person: live,
        tmdbConfigured: true,
      });
    }
  }

  const curated = buildPersonFilmography(decodedName, CURATED_MOVIES);
  return NextResponse.json({
    person: curated,
    tmdbConfigured: hasTmdbCredentials(creds),
  });
}
