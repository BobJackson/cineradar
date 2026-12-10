"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { ATLAS_REGIONS, AtlasRegionId } from "@/data/cinema-atlas";
import { AtlasPageClient } from "@/components/AtlasPageClient";
import { CineRadarApp } from "@/components/CineRadarApp";
import { PersonFilmographyClient } from "@/components/PersonFilmographyClient";
import {
  ApiStatusResponse,
  DiscoveryTab,
  EnrichedMovie,
  FestivalSlug,
  PersonFilmography,
  PersonRole,
} from "@/types/movie";

const VALID_TABS: DiscoveryTab[] = [
  "discover",
  "collections",
  "atlas",
  "hidden-gems",
  "polarizing",
  "festivals",
  "hall-of-fame",
  "watchlist",
];

const VALID_FESTIVALS: FestivalSlug[] = [
  "cannes",
  "oscar",
  "berlin",
  "venice",
  "golden-horse",
  "canon",
];

const VALID_REGIONS = new Set<string>(ATLAS_REGIONS.map((r) => r.id));

export function HomeClientWithSearchParams({
  initialMovies,
  initialStatus,
}: {
  initialMovies: EnrichedMovie[];
  initialStatus: ApiStatusResponse;
}) {
  const sp = useSearchParams();
  const initialPerson = sp.get("person")?.trim() || "";
  const rawRole = sp.get("personRole");
  const initialPersonRole: "all" | PersonRole =
    rawRole === "director" || rawRole === "actor" ? rawRole : "all";
  const rawTab = sp.get("tab");
  const initialTab: DiscoveryTab = VALID_TABS.includes(rawTab as DiscoveryTab)
    ? (rawTab as DiscoveryTab)
    : "discover";
  const rawFest = sp.get("festival");
  const initialFestival: FestivalSlug = VALID_FESTIVALS.includes(
    rawFest as FestivalSlug
  )
    ? (rawFest as FestivalSlug)
    : "cannes";

  return (
    <CineRadarApp
      key={`${initialTab}|${initialPerson}|${initialPersonRole}|${initialFestival}`}
      initialMovies={initialMovies}
      initialStatus={initialStatus}
      initialPerson={initialPerson}
      initialPersonRole={initialPersonRole}
      initialTab={initialTab}
      initialFestival={initialFestival}
    />
  );
}

export function AtlasClientWithSearchParams() {
  const sp = useSearchParams();
  const rawRegion = sp.get("region");
  const initialRegionId: AtlasRegionId =
    rawRegion && VALID_REGIONS.has(rawRegion)
      ? (rawRegion as AtlasRegionId)
      : "taiwan";

  return (
    <AtlasPageClient key={initialRegionId} initialRegionId={initialRegionId} />
  );
}

export function PersonClientWithSearchParams({
  initialPerson,
}: {
  initialPerson: PersonFilmography;
}) {
  const sp = useSearchParams();
  const rawRole = sp.get("role");
  const initialRoleFilter: "all" | PersonRole =
    rawRole === "director" || rawRole === "actor" ? rawRole : "all";

  return (
    <PersonFilmographyClient
      key={`${initialPerson.name}|${initialRoleFilter}`}
      initialPerson={initialPerson}
      initialRoleFilter={initialRoleFilter}
    />
  );
}
