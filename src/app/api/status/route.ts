import { NextRequest, NextResponse } from "next/server";
import { CURATED_MOVIES } from "@/data/curated-movies";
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

  let tmdbLiveReachable = false;
  if (tmdbConfigured && shouldTest) {
    tmdbLiveReachable = await testTmdbConnection(creds);
  }

  let mode: ApiStatusResponse["mode"] = "curated";
  let message =
    `当前运行于内置严选片库模式（${CURATED_MOVIES.length} 部跨国高分/冷门/分歧电影，五平台评分齐全），无需配置 Key 即可完整体验。`;

  if (tmdbConfigured) {
    mode = omdbConfigured ? "tmdb+omdb" : "tmdb";
    if (shouldTest) {
      message = tmdbLiveReachable
        ? omdbConfigured
          ? "TMDB + OMDb 实时双引擎已连通！已开启全网海量搜索、高清海报与跨平台实时评分补全。"
          : "TMDB 实时连接测试成功！已解锁全网海量搜索与真实高清海报。"
        : "检测到 TMDB Key，但连通性测试失败（请检查 Key 是否正确或本地网络代理设置），当前自动启用内置片库兜底。";
    } else {
      message = omdbConfigured
        ? "已配置 TMDB + OMDb 双引擎，支持全网实时发现与跨平台评分聚合。"
        : "已配置 TMDB 引擎，支持全网实时搜索与高清海报加载。";
    }
  }

  const payload: ApiStatusResponse = {
    tmdbConfigured,
    omdbConfigured,
    tmdbLiveReachable,
    mode,
    curatedCount: CURATED_MOVIES.length,
    message,
  };

  return NextResponse.json(payload);
}
