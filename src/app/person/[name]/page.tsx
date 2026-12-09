import type { Metadata } from "next";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { PersonFilmographyClient } from "@/components/PersonFilmographyClient";
import { buildPersonFilmography } from "@/lib/people";
import {
  fetchTmdbPersonFilmography,
  hasTmdbCredentials,
  resolveCredentials,
} from "@/lib/tmdb";
import { PersonRole } from "@/types/movie";

async function loadPerson(name: string) {
  const creds = resolveCredentials();
  if (hasTmdbCredentials(creds)) {
    const live = await fetchTmdbPersonFilmography(name, creds);
    if (live && live.allMovies.length > 0) {
      return live;
    }
  }
  return buildPersonFilmography(name, CURATED_MOVIES);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const decoded = decodeURIComponent(name).trim();
  const person = await loadPerson(decoded);
  const roleLabel =
    person.roles.includes("director") && person.roles.includes("actor")
      ? "导演 / 演员"
      : person.roles.includes("director")
        ? "导演"
        : "演员";

  return {
    title: `${decoded} · ${roleLabel}作品档案 — 影探雷达 CineRadar`,
    description: `查看 ${decoded} 在影探雷达收录的 ${person.stats.totalMovies} 部高分佳作（平均综合分 ${person.stats.avgConsensus}），探索五平台评分雷达与合作影人图谱。`,
  };
}

export default async function PersonPage({
  params,
  searchParams,
}: {
  params: Promise<{ name: string }>;
  searchParams: Promise<{ role?: string }>;
}) {
  const { name } = await params;
  const { role } = await searchParams;
  const decodedName = decodeURIComponent(name).trim();
  const person = await loadPerson(decodedName);

  const initialRoleFilter: "all" | PersonRole =
    role === "director" || role === "actor" ? role : "all";

  return (
    <PersonFilmographyClient
      initialPerson={person}
      initialRoleFilter={initialRoleFilter}
    />
  );
}
