import { CURATED_MOVIES } from "@/data/curated-movies";
import { hasTmdbCredentials, resolveCredentials } from "@/lib/tmdb";
import { CineRadarApp } from "@/components/CineRadarApp";
import { ApiStatusResponse } from "@/types/movie";

export default function HomePage() {
  const creds = resolveCredentials();
  const tmdbConfigured = hasTmdbCredentials(creds);
  const omdbConfigured = Boolean(creds.omdbApiKey);

  const initialStatus: ApiStatusResponse = {
    tmdbConfigured,
    omdbConfigured,
    tmdbLiveReachable: false,
    mode: tmdbConfigured
      ? omdbConfigured
        ? "tmdb+omdb"
        : "tmdb"
      : "curated",
    curatedCount: CURATED_MOVIES.length,
    message: tmdbConfigured
      ? "服务端已配置 TMDB 引擎，正在提供全网实时搜索与高清海报服务。"
      : `当前运行于内置严选片库模式（${CURATED_MOVIES.length} 部跨国高分/冷门/分歧电影，五平台评分齐全），无需配置 Key 即可完整体验。`,
  };

  // Sort default landing order by Hidden Gem Score so the most intriguing gems surface first
  const initialMovies = [...CURATED_MOVIES].sort(
    (a, b) => b.metrics.hiddenGemScore - a.metrics.hiddenGemScore
  );

  return (
    <CineRadarApp
      initialMovies={initialMovies}
      initialStatus={initialStatus}
    />
  );
}
