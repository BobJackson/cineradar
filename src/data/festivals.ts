import { CURATED_MOVIES } from "@/data/curated-movies";
import { EnrichedMovie, FestivalDefinition } from "@/types/movie";

export const FESTIVALS: FestivalDefinition[] = [
  {
    slug: "cannes",
    name: "戛纳国际电影节",
    englishName: "Festival de Cannes",
    location: "法国 · 戛纳",
    foundedYear: 1946,
    topPrize: "金棕榈奖 · Palme d'Or",
    description:
      "世界艺术电影的最高殿堂，以极具锋芒的作者选片品味闻名。囊括金棕榈、评审团大奖、最佳导演、最佳编剧与场刊传奇高分作品。",
    accentColor: "#E5A93C",
    glowColor: "rgba(229, 169, 60, 0.30)",
    keywords: ["戛纳", "金棕榈"],
  },
  {
    slug: "oscar",
    name: "奥斯卡金像奖",
    englishName: "Academy Awards",
    location: "美国 · 洛杉矶",
    foundedYear: 1929,
    topPrize: "最佳影片 / 最佳国际影片",
    description:
      "全球影响力最广的电影学院奖，尤其在最佳国际影片、最佳动画长片与最佳原创剧本赛道上，持续向世界影坛推介跨文化杰作。",
    accentColor: "#F5C518",
    glowColor: "rgba(245, 197, 24, 0.28)",
    keywords: ["奥斯卡"],
  },
  {
    slug: "berlin",
    name: "柏林国际电影节",
    englishName: "Berlinale",
    location: "德国 · 柏林",
    foundedYear: 1951,
    topPrize: "金熊奖 · Golden Bear",
    description:
      "欧洲三大电影节中最具社会现实关怀与冷峻人文深度的盛会，发掘了无数直面时代与道德困境的影史经典。",
    accentColor: "#38BDF8",
    glowColor: "rgba(56, 189, 248, 0.26)",
    keywords: ["柏林", "金熊"],
  },
  {
    slug: "venice",
    name: "威尼斯国际电影节",
    englishName: "Mostra di Venezia",
    location: "意大利 · 威尼斯",
    foundedYear: 1932,
    topPrize: "金狮奖 · Golden Lion",
    description:
      "世界上历史最悠久的电影节，偏爱风格极端鲜明、视听美学先锋且富有实验精神的银幕作者。",
    accentColor: "#FB7185",
    glowColor: "rgba(251, 113, 133, 0.28)",
    keywords: ["威尼斯", "金狮"],
  },
  {
    slug: "golden-horse",
    name: "台北金马奖",
    englishName: "Golden Horse Awards",
    location: "中国台湾 · 台北",
    foundedYear: 1962,
    topPrize: "最佳剧情长片",
    description:
      "华语电影领域最具独立审美与专业公信力的标杆奖项，见证了台湾新电影与当代华语独立作者的高光时刻。",
    accentColor: "#2DD4BF",
    glowColor: "rgba(45, 212, 191, 0.26)",
    keywords: ["金马"],
  },
  {
    slug: "canon",
    name: "影史殿堂与权威百大",
    englishName: "Sight & Sound / BBC / BAFTA Canon",
    location: "全球权威影评与学院",
    foundedYear: 1952,
    topPrize: "影史百大 · 欧洲电影奖 · BAFTA",
    description:
      "汇聚英国《视与听》十年一度影史百大、BBC 21世纪百大、英国电影学院奖（BAFTA）、欧洲电影奖与 IMDb 殿堂级认证作品。",
    accentColor: "#C084FC",
    glowColor: "rgba(192, 132, 252, 0.28)",
    keywords: [
      "视与听",
      "BBC",
      "IMDb",
      "英国电影学院",
      "欧洲电影奖",
      "东京",
      "金像奖",
      "青龙",
      "大钟",
      "圣塞巴斯蒂安",
      "圣丹斯",
      "金球奖",
    ],
  },
];

export interface FestivalAwardMatch {
  movie: EnrichedMovie;
  matchedAwards: string[];
}

export interface ResolvedFestival extends FestivalDefinition {
  films: FestivalAwardMatch[];
  stats: {
    count: number;
    avgConsensus: number;
    avgHiddenGem: number;
  };
}

export function awardTextMatchesFestival(
  awardText: string,
  festival: FestivalDefinition
): boolean {
  return festival.keywords.some((kw) => awardText.includes(kw));
}

export function getFestivalForAwardText(
  awardText: string
): FestivalDefinition | null {
  for (const fest of FESTIVALS) {
    if (awardTextMatchesFestival(awardText, fest)) {
      return fest;
    }
  }
  return null;
}

export function resolveFestival(
  festival: FestivalDefinition,
  pool: EnrichedMovie[] = CURATED_MOVIES
): ResolvedFestival {
  const films: FestivalAwardMatch[] = [];
  for (const movie of pool) {
    const matchedAwards = movie.awards.filter((a) =>
      awardTextMatchesFestival(a, festival)
    );
    if (matchedAwards.length > 0) {
      films.push({ movie, matchedAwards });
    }
  }

  films.sort(
    (a, b) =>
      b.movie.metrics.consensusScore - a.movie.metrics.consensusScore ||
      b.movie.year - a.movie.year
  );

  const count = films.length;
  const avgConsensus =
    count > 0
      ? Number(
          (
            films.reduce(
              (acc, f) => acc + f.movie.metrics.consensusScore,
              0
            ) / count
          ).toFixed(1)
        )
      : 0;
  const avgHiddenGem =
    count > 0
      ? Math.round(
          films.reduce(
            (acc, f) => acc + f.movie.metrics.hiddenGemScore,
            0
          ) / count
        )
      : 0;

  return {
    ...festival,
    films,
    stats: {
      count,
      avgConsensus,
      avgHiddenGem,
    },
  };
}

export const RESOLVED_FESTIVALS: ResolvedFestival[] = FESTIVALS.map((f) =>
  resolveFestival(f, CURATED_MOVIES)
);

export function getFestivalBySlug(slug: string): ResolvedFestival | null {
  return RESOLVED_FESTIVALS.find((f) => f.slug === slug) ?? null;
}
