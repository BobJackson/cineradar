import { NextRequest, NextResponse } from "next/server";
import { getDbStats } from "@/lib/db";
import {
  hasTmdbCredentials,
  resolveCredentials,
  testTmdbConnection,
} from "@/lib/tmdb";
import { ApiStatusResponse } from "@/types/movie";

export async function GET(request: NextRequest) {
  const creds = resolveCredentials(request.headers);
  const tmdbConfigured = hasTmdbCredentials(creds);
  const omdbConfigured = Boolean(creds.omdbApiKey);
  const shouldTest = request.nextUrl.searchParams.get("test") === "1";

  const dbStats = getDbStats();

  let tmdbLiveReachable = false;
  if (tmdbConfigured && shouldTest) {
    tmdbLiveReachable = await testTmdbConnection(creds);
  }

  let mode: ApiStatusResponse["mode"] = "curated";
  let message = `当前由 SQLite 本地持久化片库驱动（共 ${dbStats.totalMovies} 部跨国佳作，其中严选 ${dbStats.curatedCount} 部${
    dbStats.syncedCount > 0 ? ` + TMDB 同步落库 ${dbStats.syncedCount} 部` : ""
  }），无需配置 Key 即可完整体验。`;

  if (tmdbConfigured) {
    mode = omdbConfigured ? "tmdb+omdb" : "tmdb";
    if (shouldTest) {
      message = tmdbLiveReachable
        ? omdbConfigured
          ? "TMDB + OMDb 实时双引擎已连通！已支持全网搜索与一键增量同步落库至 SQLite。"
          : "TMDB 实时连接测试成功！支持全网海量搜索并可将冷门佳片持久化写入本地 SQLite。"
        : "检测到 TMDB Key，但连通性测试失败（请检查 Key 或本地代理），当前无缝使用 SQLite 本地持久化片库。";
    } else {
      message = omdbConfigured
        ? `已连接 SQLite 持久化片库（${dbStats.totalMovies} 部）+ TMDB / OMDb 双引擎。`
        : `已连接 SQLite 持久化片库（${dbStats.totalMovies} 部）+ TMDB 实时搜索与落库同步。`;
    }
  }

  const payload: ApiStatusResponse = {
    tmdbConfigured,
    omdbConfigured,
    tmdbLiveReachable,
    mode,
    curatedCount: dbStats.totalMovies,
    message,
    db: dbStats,
  };

  return NextResponse.json(payload);
}
