import { NextRequest, NextResponse } from "next/server";
import {
  forceReseedCuratedDb,
  getDbStats,
  recordSyncRun,
  upsertMoviesInDb,
} from "@/lib/db";
import {
  discoverTmdbHiddenGems,
  discoverTmdbTopRated,
  fetchTmdbMovieDetail,
  hasTmdbCredentials,
  resolveCredentials,
} from "@/lib/tmdb";
import { EnrichedMovie } from "@/types/movie";

export async function POST(request: NextRequest) {
  let action = "tmdb-sync";
  try {
    const body = (await request.json()) as { action?: string };
    if (body?.action) action = body.action;
  } catch {
    // default action
  }

  if (action === "reseed") {
    const upserted = forceReseedCuratedDb();
    return NextResponse.json({
      ok: true,
      action,
      upsertedCount: upserted,
      message: `已刷新并持久化 ${upserted} 部精选影片至 SQLite 数据库`,
      db: getDbStats(),
    });
  }

  const creds = resolveCredentials(request.headers);
  if (!hasTmdbCredentials(creds)) {
    recordSyncRun({
      source: "tmdb",
      status: "skipped",
      fetchedCount: 0,
      upsertedCount: 0,
      message: "未检测到 TMDB API Key，跳过远端增量拉取（本地 SQLite 精选片库已就绪）",
    });
    return NextResponse.json(
      {
        ok: false,
        message:
          "请先在上方填写 TMDB API Key / Read Access Token（或配置 .env.local），即可一键抓取并持久化 TMDB 最新高分冷门佳片。",
        db: getDbStats(),
      },
      { status: 400 }
    );
  }

  try {
    const [gems, topRated] = await Promise.all([
      discoverTmdbHiddenGems(creds),
      discoverTmdbTopRated(creds),
    ]);

    const merged = new Map<string, EnrichedMovie>();
    for (const m of [...gems, ...topRated]) {
      merged.set(m.id, m);
    }
    const candidates = Array.from(merged.values());

    if (candidates.length === 0) {
      recordSyncRun({
        source: creds.omdbApiKey ? "tmdb+omdb" : "tmdb",
        status: "error",
        fetchedCount: 0,
        upsertedCount: 0,
        message: "TMDB 接口未能返回新片（请检查密钥或网络代理状态）",
      });
      return NextResponse.json(
        {
          ok: false,
          message: "TMDB 连接超时或未返回数据，本地 SQLite 现有片库保持不变。",
          db: getDbStats(),
        },
        { status: 502 }
      );
    }

    // Enrich top 8 fresh hits with full credits + single trailer + optional OMDb ratings
    const enrichedBatch: EnrichedMovie[] = [];
    for (const item of candidates.slice(0, 8)) {
      if (item.tmdbId) {
        const detailed = await fetchTmdbMovieDetail(item.tmdbId, creds);
        enrichedBatch.push(detailed ?? item);
      } else {
        enrichedBatch.push(item);
      }
    }
    for (const rest of candidates.slice(8)) {
      enrichedBatch.push(rest);
    }

    const upserted = upsertMoviesInDb(enrichedBatch);
    const msg = `已从 TMDB 拉取 ${candidates.length} 部高分/冷门影片并持久化落库 ${upserted} 条记录`;
    recordSyncRun({
      source: creds.omdbApiKey ? "tmdb+omdb" : "tmdb",
      status: "success",
      fetchedCount: candidates.length,
      upsertedCount: upserted,
      message: msg,
    });

    return NextResponse.json({
      ok: true,
      action,
      fetchedCount: candidates.length,
      upsertedCount: upserted,
      message: msg,
      db: getDbStats(),
    });
  } catch {
    recordSyncRun({
      source: "tmdb",
      status: "error",
      fetchedCount: 0,
      upsertedCount: 0,
      message: "TMDB 同步过程出现异常，已回退保留本地 SQLite 数据",
    });
    return NextResponse.json(
      {
        ok: false,
        message: "同步请求异常，本地 SQLite 数据库未受影响。",
        db: getDbStats(),
      },
      { status: 500 }
    );
  }
}
