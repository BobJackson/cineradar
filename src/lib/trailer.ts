import type {
  MovieTrailer,
  TrailerCandidate,
  TrailerProvider,
  TrailerType,
} from "@/types/movie";

const TYPE_PRIORITY: Record<TrailerType, number> = {
  official: 52,
  trailer: 40,
  teaser: 20,
  clip: 4,
  featurette: 0,
};

const PROVIDER_PRIORITY: Record<TrailerProvider, number> = {
  bilibili: 16,
  youtube: 10,
  vimeo: 6,
};

const PREFERRED_TITLE_RE =
  /(正式预告|官方预告|官方中字|终极预告|国际版预告|中字预告|4K修复|蓝光预告|Official\s+Trailer|Theatrical\s+Trailer)/i;
const TEASER_TITLE_RE = /(先导|前导|teaser|tv\s*spot|short\s*preview)/i;
const NOISE_TITLE_RE =
  /(不是预告片|瞎剪|解说|混剪|影评|拉片|花絮|幕后|采访|reaction|behind\s+the\s+scenes|featurette|clip|interview)/i;

export function formatTrailerDuration(seconds?: number): string | undefined {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return undefined;
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function buildTrailerEmbedUrl(
  provider: TrailerProvider,
  videoId: string,
  cid?: number,
  autoplay = false
): string {
  const cleanId = videoId.trim();
  if (provider === "bilibili") {
    const cidPart = cid ? `&cid=${cid}` : "";
    return `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(
      cleanId
    )}${cidPart}&page=1&high_quality=1&danmaku=0&autoplay=${autoplay ? 1 : 0}`;
  }
  if (provider === "vimeo") {
    return `https://player.vimeo.com/video/${encodeURIComponent(
      cleanId
    )}?autoplay=${autoplay ? 1 : 0}`;
  }
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    cleanId
  )}?rel=0&modestbranding=1&autoplay=${autoplay ? 1 : 0}`;
}

export function buildTrailerWatchUrl(
  provider: TrailerProvider,
  videoId: string
): string {
  const cleanId = videoId.trim();
  if (provider === "bilibili") {
    return `https://www.bilibili.com/video/${encodeURIComponent(cleanId)}`;
  }
  if (provider === "vimeo") {
    return `https://vimeo.com/${encodeURIComponent(cleanId)}`;
  }
  return `https://www.youtube.com/watch?v=${encodeURIComponent(cleanId)}`;
}

function inferTrailerType(c: TrailerCandidate): TrailerType {
  if (c.type) return c.type;
  if (NOISE_TITLE_RE.test(c.title)) return "featurette";
  if (TEASER_TITLE_RE.test(c.title)) return "teaser";
  if (c.official || PREFERRED_TITLE_RE.test(c.title)) return "official";
  return "trailer";
}

function buildTrailerLabel(c: TrailerCandidate, type: TrailerType): string {
  if (c.provider === "bilibili") {
    if (/4K/i.test(c.title)) return "4K 修复预告";
    if (/蓝光/i.test(c.title)) return "蓝光高清预告";
    if (/中字|中英/i.test(c.title)) return "官方中字预告";
    if (type === "teaser") return "先导预告";
    return "官方预告片";
  }
  if (type === "teaser") return "Official Teaser";
  return c.official ? "Official Trailer" : "Trailer";
}

function scoreTrailerCandidate(c: TrailerCandidate): number {
  const type = inferTrailerType(c);
  let score = TYPE_PRIORITY[type] + PROVIDER_PRIORITY[c.provider];

  if (c.official) score += 26;
  if (PREFERRED_TITLE_RE.test(c.title)) score += 20;
  if (TEASER_TITLE_RE.test(c.title)) score -= 8;
  if (NOISE_TITLE_RE.test(c.title)) score -= 75;

  const lang = (c.language || "").toLowerCase();
  if (lang.startsWith("zh") || /中字|中文|台版|港版/.test(c.title)) {
    score += 18;
  } else if (lang.startsWith("en")) {
    score += 8;
  }

  if (c.resolution && c.resolution >= 2160) {
    score += 12;
  } else if (c.resolution && c.resolution >= 1080) {
    score += 8;
  }

  if (c.durationSec) {
    if (c.durationSec >= 65 && c.durationSec <= 185) {
      score += 14;
    } else if (c.durationSec < 40) {
      score -= 12;
    } else if (c.durationSec > 240) {
      score -= 18;
    }
  }

  if (c.views && c.views > 0) {
    score += Math.min(16, Math.log10(Math.max(10, c.views)) * 3.2);
  }

  return score;
}

/**
 * Deterministically deduplicates and ranks any number of trailer candidates,
 * strictly retaining ONLY ONE highest-quality trailer per movie.
 */
export function selectPrimaryTrailer(
  candidates: TrailerCandidate[] | null | undefined
): MovieTrailer | null {
  if (!candidates || candidates.length === 0) return null;

  // 1. Deduplicate identical provider+videoId entries
  const uniqueMap = new Map<string, TrailerCandidate>();
  for (const raw of candidates) {
    const cleanId = raw.videoId?.trim();
    if (!cleanId) continue;
    const key = `${raw.provider}:${cleanId.toLowerCase()}`;
    if (!uniqueMap.has(key)) {
      uniqueMap.set(key, { ...raw, videoId: cleanId });
    }
  }

  const unique = Array.from(uniqueMap.values());
  if (unique.length === 0) return null;

  // 2. If real trailers/teasers exist, drop clips and featurettes so they never win
  const primaryTier = unique.filter((c) => {
    const t = inferTrailerType(c);
    return t === "official" || t === "trailer" || t === "teaser";
  });
  const pool = primaryTier.length > 0 ? primaryTier : unique;

  // 3. Sort deterministically by score, then official, then duration proximity, then publishedAt
  const ranked = [...pool].sort((a, b) => {
    const diff = scoreTrailerCandidate(b) - scoreTrailerCandidate(a);
    if (Math.abs(diff) > 0.01) return diff;
    if (Boolean(b.official) !== Boolean(a.official)) {
      return b.official ? 1 : -1;
    }
    const pubA = a.publishedAt ? Date.parse(a.publishedAt) || 0 : 0;
    const pubB = b.publishedAt ? Date.parse(b.publishedAt) || 0 : 0;
    if (pubB !== pubA) return pubB - pubA;
    return a.videoId.localeCompare(b.videoId);
  });

  // 4. Strictly keep ONLY ONE winner
  const winner = ranked[0];
  const winnerType = inferTrailerType(winner);

  return {
    provider: winner.provider,
    videoId: winner.videoId,
    cid: winner.cid,
    title: winner.title.trim(),
    duration: formatTrailerDuration(winner.durationSec),
    label: buildTrailerLabel(winner, winnerType),
    official: Boolean(winner.official || winnerType === "official"),
    type: winnerType,
    watchUrl: buildTrailerWatchUrl(winner.provider, winner.videoId),
    embedUrl: buildTrailerEmbedUrl(
      winner.provider,
      winner.videoId,
      winner.cid,
      false
    ),
    dedupedFromCount: unique.length,
  };
}

export interface TmdbVideoItem {
  key?: string;
  name?: string;
  site?: string;
  type?: string;
  official?: boolean;
  size?: number;
  iso_639_1?: string;
  published_at?: string;
}

/**
 * Converts a TMDB `/movie/{id}/videos` result list (which frequently returns
 * 5–20 trailers, teasers, clips, and featurettes) into strictly ONE best trailer.
 */
export function selectPrimaryTmdbTrailer(
  videos: TmdbVideoItem[] | undefined | null
): MovieTrailer | null {
  if (!videos || videos.length === 0) return null;

  const candidates: TrailerCandidate[] = [];
  for (const v of videos) {
    if (!v.key) continue;
    const siteLower = (v.site || "").toLowerCase();
    let provider: TrailerProvider | null = null;
    if (siteLower === "youtube") provider = "youtube";
    else if (siteLower === "vimeo") provider = "vimeo";
    if (!provider) continue;

    const rawType = (v.type || "").toLowerCase();
    let type: TrailerType = "clip";
    if (rawType === "trailer") {
      type = v.official ? "official" : "trailer";
    } else if (rawType === "teaser") {
      type = "teaser";
    } else if (rawType === "featurette" || rawType === "behind the scenes") {
      type = "featurette";
    }

    candidates.push({
      provider,
      videoId: v.key,
      title: v.name || "Official Trailer",
      language: v.iso_639_1,
      official: Boolean(v.official),
      type,
      resolution: v.size,
      publishedAt: v.published_at,
    });
  }

  return selectPrimaryTrailer(candidates);
}
