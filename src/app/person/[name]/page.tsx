import { Suspense } from "react";
import type { Metadata } from "next";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { PersonFilmographyClient } from "@/components/PersonFilmographyClient";
import { PersonClientWithSearchParams } from "@/components/SearchParamsWrappers";
import { getAllMoviesFromDb } from "@/lib/db";
import {
  buildPersonFilmography,
  getAllUniquePersonNames,
} from "@/lib/people";
import {
  fetchTmdbPersonFilmography,
  hasTmdbCredentials,
  resolveCredentials,
} from "@/lib/tmdb";

export function generateStaticParams() {
  return getAllUniquePersonNames(CURATED_MOVIES).map((name) => ({ name }));
}

async function loadPerson(name: string) {
  if (process.env.GITHUB_PAGES === "true") {
    return buildPersonFilmography(name, CURATED_MOVIES);
  }
  const creds = resolveCredentials();
  if (hasTmdbCredentials(creds)) {
    const live = await fetchTmdbPersonFilmography(name, creds);
    if (live && live.allMovies.length > 0) {
      return live;
    }
  }
  return buildPersonFilmography(name, getAllMoviesFromDb());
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
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name).trim();
  const person = await loadPerson(decodedName);

  return (
    <Suspense
      fallback={
        <PersonFilmographyClient
          initialPerson={person}
          initialRoleFilter="all"
        />
      }
    >
      <PersonClientWithSearchParams initialPerson={person} />
    </Suspense>
  );
}
