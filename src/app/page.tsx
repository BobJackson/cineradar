import { Suspense } from "react";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { CineRadarApp } from "@/components/CineRadarApp";
import { HomeClientWithSearchParams } from "@/components/SearchParamsWrappers";
import { getAllMoviesFromDb, getDbStats } from "@/lib/db";
import { hasTmdbCredentials, resolveCredentials } from "@/lib/tmdb";
import { ApiStatusResponse } from "@/types/movie";

export default async function HomePage() {
  const isStaticPages = process.env.GITHUB_PAGES === "true";

  if (isStaticPages) {
    const initialMovies = [...CURATED_MOVIES].sort(
      (a, b) =>
        b.metrics.hiddenGemScore - a.metrics.hiddenGemScore ||
        b.metrics.consensusScore - a.metrics.consensusScore
    );
    const initialStatus: ApiStatusResponse = {
      tmdbConfigured: false,
      omdbConfigured: false,
      tmdbLiveReachable: false,
      mode: "curated",
      curatedCount: initialMovies.length,
      message: `GitHub Pages 静态展馆模式（内置 ${initialMovies.length} 部 1950–2026 跨国高分/冷门/分歧与纪录片佳作，支持五维雷达、世界版图、35mm 胶片轴与本地观影清单）。`,
    };

    return (
      <Suspense
        fallback={
          <CineRadarApp
            initialMovies={initialMovies}
            initialStatus={initialStatus}
          />
        }
      >
        <HomeClientWithSearchParams
          initialMovies={initialMovies}
          initialStatus={initialStatus}
        />
      </Suspense>
    );
  }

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
    <Suspense
      fallback={
        <CineRadarApp
          initialMovies={initialMovies}
          initialStatus={initialStatus}
        />
      }
    >
      <HomeClientWithSearchParams
        initialMovies={initialMovies}
        initialStatus={initialStatus}
      />
    </Suspense>
  );
}
