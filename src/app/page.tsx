import { getAllMoviesFromDb, getDbStats } from "@/lib/db";
import { hasTmdbCredentials, resolveCredentials } from "@/lib/tmdb";
import { CineRadarApp } from "@/components/CineRadarApp";
import {
  ApiStatusResponse,
  DiscoveryTab,
  FestivalSlug,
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

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{
    person?: string;
    personRole?: string;
    tab?: string;
    festival?: string;
  }>;
}) {
  const sp = await searchParams;
  const initialPerson = sp.person?.trim() || "";
  const initialPersonRole: "all" | PersonRole =
    sp.personRole === "director" || sp.personRole === "actor"
      ? sp.personRole
      : "all";
  const initialTab: DiscoveryTab = VALID_TABS.includes(sp.tab as DiscoveryTab)
    ? (sp.tab as DiscoveryTab)
    : "discover";
  const initialFestival: FestivalSlug = VALID_FESTIVALS.includes(
    sp.festival as FestivalSlug
  )
    ? (sp.festival as FestivalSlug)
    : "cannes";

  const creds = resolveCredentials();
  const tmdbConfigured = hasTmdbCredentials(creds);
  const omdbConfigured = Boolean(creds.omdbApiKey);

  const initialMovies = getAllMoviesFromDb();
  const dbStats = getDbStats();

  const initialStatus: ApiStatusResponse = {
    tmdbConfigured,
    omdbConfigured,
    tmdbLiveReachable: false,
    mode: tmdbConfigured
      ? omdbConfigured
        ? "tmdb+omdb"
        : "tmdb"
      : "curated",
    curatedCount: dbStats.totalMovies,
    message: tmdbConfigured
      ? `已连接 SQLite 本地持久化片库（${dbStats.totalMovies} 部）与 TMDB 实时搜索引擎。`
      : `当前由 SQLite 本地持久化片库驱动（共 ${dbStats.totalMovies} 部跨国高分/冷门/分歧与纪录片佳作），无需配置 Key 即可完整体验。`,
    db: dbStats,
  };

  return (
    <CineRadarApp
      initialMovies={initialMovies}
      initialStatus={initialStatus}
      initialPerson={initialPerson}
      initialPersonRole={initialPersonRole}
      initialTab={initialTab}
      initialFestival={initialFestival}
    />
  );
}
