import { NextRequest, NextResponse } from "next/server";
import { getAllMoviesFromDb } from "@/lib/db";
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

  const stored = buildPersonFilmography(decodedName, getAllMoviesFromDb());
  return NextResponse.json({
    person: stored,
    tmdbConfigured: hasTmdbCredentials(creds),
  });
}
