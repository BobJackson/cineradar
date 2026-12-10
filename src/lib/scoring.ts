import {
  ComputedMetrics,
  DiscoveryBadge,
  DivergenceLevel,
  EnrichedMovie,
  MovieBase,
  MultiPlatformRatings,
  PlatformKey,
} from "@/types/movie";

export const PLATFORM_META: Record<
  PlatformKey,
  {
    label: string;
    shortLabel: string;
    color: string;
    max: number;
    suffix: string;
    weight: number;
  }
> = {
  douban: {
    label: "豆瓣电影",
    shortLabel: "豆瓣",
    color: "#2CB67D",
    max: 10,
    suffix: "",
    weight: 1.25,
  },
  imdb: {
    label: "IMDb",
    shortLabel: "IMDb",
    color: "#F5C518",
    max: 10,
    suffix: "",
    weight: 1.2,
  },
  rottenTomatoes: {
    label: "烂番茄",
    shortLabel: "烂番茄",
    color: "#E84A43",
    max: 100,
    suffix: "%",
    weight: 0.95,
  },
  tmdb: {
    label: "TMDB",
    shortLabel: "TMDB",
    color: "#22B8CF",
    max: 10,
    suffix: "",
    weight: 0.85,
  },
  metacritic: {
    label: "Metacritic",
    shortLabel: "MTC",
    color: "#A3E635",
    max: 100,
    suffix: "",
    weight: 1.0,
  },
};

export const PLATFORM_ORDER: PlatformKey[] = [
  "douban",
  "imdb",
  "rottenTomatoes",
  "tmdb",
  "metacritic",
];

export function normalizeScore(
  key: PlatformKey,
  value: number | null | undefined
): number | null {
  if (value === null || value === undefined || Number.isNaN(value) || value <= 0) {
    return null;
  }
  const meta = PLATFORM_META[key];
  const pct = meta.max === 10 ? value * 10 : value;
  return Math.max(0, Math.min(100, Number(pct.toFixed(1))));
}

export function formatPlatformScore(
  key: PlatformKey,
  value: number | null | undefined
): string {
  if (value === null || value === undefined || value <= 0) return "—";
  if (key === "rottenTomatoes") return `${Math.round(value)}%`;
  if (key === "metacritic") return `${Math.round(value)}`;
  return value.toFixed(1);
}

export function computeMovieMetrics(movie: MovieBase): ComputedMetrics {
  const { ratings, exposureIndex, awards } = movie;

  const normalizedRatings: Record<PlatformKey, number | null> = {
    douban: normalizeScore("douban", ratings.douban.value),
    imdb: normalizeScore("imdb", ratings.imdb.value),
    rottenTomatoes: normalizeScore("rottenTomatoes", ratings.rottenTomatoes.value),
    tmdb: normalizeScore("tmdb", ratings.tmdb.value),
    metacritic: normalizeScore("metacritic", ratings.metacritic.value),
  };

  let weightedSum = 0;
  let weightTotal = 0;
  const tenScaleScores: number[] = [];

  for (const key of PLATFORM_ORDER) {
    const norm = normalizedRatings[key];
    if (norm !== null) {
      const w = PLATFORM_META[key].weight;
      weightedSum += (norm / 10) * w;
      weightTotal += w;
      tenScaleScores.push(norm / 10);
    }
  }

  const platformCount = tenScaleScores.length;
  const consensusScore =
    weightTotal > 0 ? Number((weightedSum / weightTotal).toFixed(2)) : 0;

  // Standard deviation across available platforms on 0-10 scale
  let divergenceIndex = 0;
  if (tenScaleScores.length >= 2) {
    const mean =
      tenScaleScores.reduce((acc, v) => acc + v, 0) / tenScaleScores.length;
    const variance =
      tenScaleScores.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) /
      tenScaleScores.length;
    divergenceIndex = Number(Math.sqrt(variance).toFixed(2));
  }

  const eastWestGap =
    normalizedRatings.douban !== null && normalizedRatings.imdb !== null
      ? Number(((normalizedRatings.douban - normalizedRatings.imdb) / 10).toFixed(1))
      : null;

  const criticValues = [
    normalizedRatings.rottenTomatoes,
    normalizedRatings.metacritic,
  ].filter((v): v is number => v !== null);
  const audienceValues = [
    normalizedRatings.douban,
    normalizedRatings.imdb,
    normalizedRatings.tmdb,
  ].filter((v): v is number => v !== null);

  const criticAudienceGap =
    criticValues.length > 0 && audienceValues.length > 0
      ? Number(
          (
            (criticValues.reduce((a, b) => a + b, 0) / criticValues.length -
              audienceValues.reduce((a, b) => a + b, 0) / audienceValues.length) /
            10
          ).toFixed(1)
        )
      : null;

  let divergenceLevel: DivergenceLevel = "consensus";
  if (divergenceIndex >= 0.78 || Math.abs(eastWestGap ?? 0) >= 1.0 || Math.abs(criticAudienceGap ?? 0) >= 1.1) {
    divergenceLevel = "polarizing";
  } else if (divergenceIndex >= 0.42 || Math.abs(eastWestGap ?? 0) >= 0.6) {
    divergenceLevel = "moderate";
  }

  const divergenceInsight = buildDivergenceInsight({
    platformCount,
    divergenceLevel,
    eastWestGap,
    criticAudienceGap,
    ratings,
  });

  // Hidden Gem Score (0-100):
  // High consensus + low mainstream exposure + festival pedigree bonus
  const qualityFactor = Math.max(0, Math.min(1, (consensusScore - 6.6) / 2.6));
  const rarityFactor = Math.max(0, Math.min(1, (100 - exposureIndex) / 100));
  const awardBonus = Math.min(8, awards.length * 2.5);
  const gemRaw =
    qualityFactor * 54 +
    rarityFactor * 38 +
    (qualityFactor > 0.45 && rarityFactor > 0.45 ? 10 : 0) +
    awardBonus;
  const hiddenGemScore = Math.round(Math.max(0, Math.min(99, gemRaw)));

  const badges: DiscoveryBadge[] = [];
  if (hiddenGemScore >= 74 && exposureIndex <= 58 && consensusScore >= 7.7) {
    badges.push("hidden-gem");
  }
  if (divergenceLevel === "polarizing") {
    badges.push("polarizing");
  }
  if (consensusScore >= 8.35 && divergenceLevel === "consensus" && platformCount >= 3) {
    badges.push("consensus");
  }
  if (
    (criticAudienceGap !== null && criticAudienceGap >= 0.9) ||
    ((ratings.metacritic.value ?? 0) >= 88 && (ratings.rottenTomatoes.value ?? 0) >= 92)
  ) {
    badges.push("critic-darling");
  }

  let primaryBadge: DiscoveryBadge = "consensus";
  if (badges.includes("hidden-gem")) {
    primaryBadge = "hidden-gem";
  } else if (badges.includes("polarizing")) {
    primaryBadge = "polarizing";
  } else if (badges.includes("consensus")) {
    primaryBadge = "consensus";
  } else if (badges.includes("critic-darling")) {
    primaryBadge = "critic-darling";
  }

  return {
    consensusScore,
    platformCount,
    divergenceIndex,
    divergenceLevel,
    divergenceInsight,
    eastWestGap,
    criticAudienceGap,
    hiddenGemScore,
    normalizedRatings,
    primaryBadge,
    badges,
  };
}

function buildDivergenceInsight({
  platformCount,
  divergenceLevel,
  eastWestGap,
  criticAudienceGap,
  ratings,
}: {
  platformCount: number;
  divergenceLevel: DivergenceLevel;
  eastWestGap: number | null;
  criticAudienceGap: number | null;
  ratings: MultiPlatformRatings;
}): string {
  if (platformCount < 2) {
    return "当前仅接入单平台实时评分，配置 OMDb Key 可解锁全平台分歧雷达";
  }

  if (criticAudienceGap !== null && criticAudienceGap >= 1.1) {
    return `影评人高度推崇 · 专业媒体高于大众评分 +${criticAudienceGap.toFixed(1)}，作者美学鲜明`;
  }
  if (criticAudienceGap !== null && criticAudienceGap <= -1.0) {
    return `观众封神 · 大众口碑高于专业影评 +${Math.abs(criticAudienceGap).toFixed(1)} 分，影评人明显低估其观影爽感与共鸣`;
  }
  if (eastWestGap !== null && eastWestGap >= 0.8) {
    return `东亚语境共鸣更强 · 豆瓣领先 IMDb +${eastWestGap.toFixed(1)} 分`;
  }
  if (eastWestGap !== null && eastWestGap <= -0.8) {
    return `海外评价更狂热 · IMDb 高于豆瓣 +${Math.abs(eastWestGap).toFixed(1)} 分`;
  }
  if (divergenceLevel === "polarizing") {
    return "跨平台评价呈现两极化，适合对风格化表达有好奇心的影迷";
  }
  if (
    divergenceLevel === "consensus" &&
    (ratings.douban.value ?? 0) >= 8.3 &&
    (ratings.imdb.value ?? 0) >= 8.0
  ) {
    return "东西方观众与专业影评罕见达成高度共识，盲选几乎不会踩雷";
  }
  if (divergenceLevel === "consensus") {
    return "五平台口碑高度一致，跨文化接受度极稳";
  }
  return "整体口碑稳健，在不同影迷圈层中存在温和审美侧重";
}

export function enrichMovie(movie: MovieBase): EnrichedMovie {
  return {
    ...movie,
    metrics: computeMovieMetrics(movie),
  };
}

export function getSimilarMovies(
  target: EnrichedMovie,
  pool: EnrichedMovie[],
  limit = 4
): EnrichedMovie[] {
  return pool
    .filter((m) => m.id !== target.id)
    .map((candidate) => {
      const sharedGenres = candidate.genres.filter((g) =>
        target.genres.includes(g)
      ).length;
      const sharedMoods = candidate.moods.filter((m) =>
        target.moods.includes(m)
      ).length;
      const sameRegion = candidate.region === target.region ? 1.2 : 0;
      const closeEra = Math.abs(candidate.year - target.year) <= 12 ? 0.6 : 0;
      const score =
        sharedGenres * 2.5 +
        sharedMoods * 2 +
        sameRegion +
        closeEra +
        candidate.metrics.consensusScore * 0.15;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.candidate);
}
