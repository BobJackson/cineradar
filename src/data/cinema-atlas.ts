import { CURATED_MOVIES } from "@/data/curated-movies";
import { EnrichedMovie } from "@/types/movie";

export type AtlasRegionId =
  | "taiwan"
  | "hong-kong"
  | "china-mainland"
  | "japan"
  | "south-korea"
  | "iran"
  | "nordic"
  | "france-benelux"
  | "italy"
  | "uk"
  | "germany-east"
  | "argentina"
  | "brazil"
  | "north-america";

export interface AtlasRegionDefinition {
  id: AtlasRegionId;
  name: string;
  englishName: string;
  cityTag: string;
  /** Longitude, Latitude for pin placement on Natural Earth map */
  coordinates: [number, number];
  /** ISO 3166-1 numeric string IDs matching world-atlas/countries-110m.json */
  isoIds: string[];
  /** Country strings matched against movie.countries */
  countryMatches: string[];
  /** Curatorial poetic profile of this cinema region */
  cinemaSignature: string;
  accentColor: string;
  /** Optional label offset on the SVG canvas so dense East Asian / European pins never collide */
  labelOffset?: [number, number];
}

export const ATLAS_REGIONS: AtlasRegionDefinition[] = [
  {
    id: "taiwan",
    name: "中国台湾",
    englishName: "Taiwanese Cinema",
    cityTag: "台北 · 台湾新电影",
    coordinates: [121.0, 23.7],
    isoIds: ["158"],
    countryMatches: ["中国台湾"],
    cinemaSignature:
      "从杨德昌的台北玻璃倒影到钟孟宏的灼热日光，凝视华语现代家庭与时代变迁最深沉的诗意。",
    accentColor: "#2DD4BF",
    labelOffset: [14, 4],
  },
  {
    id: "hong-kong",
    name: "中国香港",
    englishName: "Hong Kong Cinema",
    cityTag: "香港 · 霓虹新浪潮",
    coordinates: [114.2, 22.3],
    isoIds: [],
    countryMatches: ["中国香港"],
    cinemaSignature:
      "昏黄路灯、窄巷旗袍与抽帧霓虹，王家卫在九十年代至千禧年铸就了无可复制的东方暧昧美学。",
    accentColor: "#FB7185",
    labelOffset: [-12, 16],
  },
  {
    id: "china-mainland",
    name: "中国大陆",
    englishName: "Mainland China",
    cityTag: "华北 / 凯里 · 独立孤品",
    coordinates: [105.0, 35.0],
    isoIds: ["156"],
    countryMatches: ["中国大陆"],
    cinemaSignature:
      "华北灰蒙蒙的工业长镜头与黔东南潮湿的 3D 造梦迷宫，当代华语独立电影最具孤勇精神的声响。",
    accentColor: "#F59E0B",
    labelOffset: [-14, -12],
  },
  {
    id: "japan",
    name: "日本",
    englishName: "Japanese Cinema",
    cityTag: "东京 / 广岛 · 禅意与异想",
    coordinates: [138.3, 36.2],
    isoIds: ["392"],
    countryMatches: ["日本"],
    cinemaSignature:
      "一端是是枝裕和、滨口龙介与文德斯式的极简日常微光，另一端是宫崎骏、今敏与黑泽清的极致想象与心理暗涌。",
    accentColor: "#E5A93C",
    labelOffset: [14, -6],
  },
  {
    id: "south-korea",
    name: "韩国",
    englishName: "South Korean Cinema",
    cityTag: "首尔 / 釜山 · 类型与锋芒",
    coordinates: [127.8, 36.5],
    isoIds: ["410"],
    countryMatches: ["韩国"],
    cinemaSignature:
      "奉俊昊、李沧东、朴赞郁三足鼎立，将凌厉社会阶级剖析、犯罪悬疑与极致美学融合至世界之巅。",
    accentColor: "#F07B3F",
    labelOffset: [4, -15],
  },
  {
    id: "iran",
    name: "伊朗",
    englishName: "Iranian Cinema",
    cityTag: "德黑兰 · 道德剧作巅峰",
    coordinates: [53.7, 32.4],
    isoIds: ["364"],
    countryMatches: ["伊朗"],
    cinemaSignature:
      "以最朴素的日常切口构筑精密如瑞士钟表的道德罗生门，在全球三大电影节与奥斯卡屡创神话。",
    accentColor: "#38BDF8",
    labelOffset: [12, 6],
  },
  {
    id: "nordic",
    name: "北欧",
    englishName: "Nordic Cinema",
    cityTag: "哥本哈根 / 奥斯陆",
    coordinates: [13.5, 60.5],
    isoIds: ["208", "578", "752"],
    countryMatches: ["丹麦", "挪威", "瑞典"],
    cinemaSignature:
      "清冽北欧日光下最锐利的人性手术刀与轻盈都市成长诗，直面群体偏见与三十岁灵魂迷茫。",
    accentColor: "#60A5FA",
    labelOffset: [12, -8],
  },
  {
    id: "france-benelux",
    name: "法国与比荷",
    englishName: "French & Benelux Cinema",
    cityTag: "巴黎 / 布鲁塞尔 · 戛纳主场",
    coordinates: [3.0, 47.6],
    isoIds: ["250", "056", "528"],
    countryMatches: ["法国", "比利时", "荷兰"],
    cinemaSignature:
      "从油画凝视美学到精密法庭解剖，法语区与比荷作者持续定义着当代欧洲艺术电影的审美高度。",
    accentColor: "#F472B6",
    labelOffset: [-14, 14],
  },
  {
    id: "italy",
    name: "意大利",
    englishName: "Italian Cinema",
    cityTag: "托斯卡纳 · 胶片魔幻现实",
    coordinates: [12.6, 42.8],
    isoIds: ["380"],
    countryMatches: ["意大利"],
    cinemaSignature:
      "继承费里尼与新现实主义血脉，以 16mm/35mm 胶片在地中海废墟间编织轻盈而心碎的魔幻童话。",
    accentColor: "#EAB308",
    labelOffset: [12, 12],
  },
  {
    id: "uk",
    name: "英国",
    englishName: "British Cinema",
    cityTag: "伦敦 / 苏格兰 · 克制与先锋",
    coordinates: [-2.8, 54.4],
    isoIds: ["826"],
    countryMatches: ["英国"],
    cinemaSignature:
      "既有夏洛特·威尔斯极具私密记忆温度的独立佳作，也有乔纳森·格雷泽颠覆视听边界的冷峻先锋实验。",
    accentColor: "#A78BFA",
    labelOffset: [-14, -10],
  },
  {
    id: "germany-east",
    name: "德波与俄语影史",
    englishName: "Central & Eastern Europe",
    cityTag: "柏林 / 莫斯科 · 历史与哲学",
    coordinates: [28.0, 54.0],
    isoIds: ["276", "616", "643"],
    countryMatches: ["德国", "波兰", "苏联"],
    cinemaSignature:
      "从塔可夫斯基“雕刻时光”的哲学科幻，到柏林墙与历史阴影下振聋发聩的良知奏鸣。",
    accentColor: "#A3E635",
    labelOffset: [14, -4],
  },
  {
    id: "argentina",
    name: "阿根廷",
    englishName: "Argentine Cinema",
    cityTag: "布宜诺斯艾利斯 · 深情悬疑",
    coordinates: [-63.6, -35.4],
    isoIds: ["032"],
    countryMatches: ["阿根廷"],
    cinemaSignature:
      "把足球场狂潮、历史创伤、神级长镜头调度与跨越二十五年的克制深情完美融于一炉。",
    accentColor: "#38BDF8",
    labelOffset: [12, 4],
  },
  {
    id: "brazil",
    name: "巴西",
    englishName: "Brazilian Cinema",
    cityTag: "里约热内卢 · 烈日史诗",
    coordinates: [-49.5, -14.2],
    isoIds: ["076"],
    countryMatches: ["巴西"],
    cinemaSignature:
      "以令人屏息的快切剪辑与滚烫街头生命力，将里约烈日下的残酷现实拍成世界影史级震撼史诗。",
    accentColor: "#F59E0B",
    labelOffset: [12, 4],
  },
  {
    id: "north-america",
    name: "北美",
    englishName: "North American Cinema",
    cityTag: "纽约 / 洛杉矶 / 蒙特利尔",
    coordinates: [-98.5, 39.8],
    isoIds: ["840", "124"],
    countryMatches: ["美国", "加拿大"],
    cinemaSignature:
      "跨越黄金年代《十二怒汉》的单场景经典、大卫·林奇与马力克的梦境诗篇，到 A24 与小成本科幻奇迹。",
    accentColor: "#E5A93C",
    labelOffset: [0, -16],
  },
];

export interface ResolvedAtlasRegion extends AtlasRegionDefinition {
  movies: EnrichedMovie[];
  primaryCount: number;
  avgConsensus: number;
  maxHiddenGem: number;
}

export function resolveAtlasRegions(
  pool: EnrichedMovie[] = CURATED_MOVIES
): ResolvedAtlasRegion[] {
  return ATLAS_REGIONS.map((region) => {
    const matched = pool.filter((movie) =>
      movie.countries.some((c) => region.countryMatches.includes(c))
    );

    // Primary country movies come first, then sorted by hidden gem & consensus
    const sorted = [...matched].sort((a, b) => {
      const aPrimary = region.countryMatches.includes(a.countries[0]) ? 1 : 0;
      const bPrimary = region.countryMatches.includes(b.countries[0]) ? 1 : 0;
      if (bPrimary !== aPrimary) return bPrimary - aPrimary;
      return (
        b.metrics.consensusScore - a.metrics.consensusScore ||
        b.metrics.hiddenGemScore - a.metrics.hiddenGemScore
      );
    });

    const primaryCount = sorted.filter((m) =>
      region.countryMatches.includes(m.countries[0])
    ).length;

    const avgConsensus =
      sorted.length > 0
        ? Number(
            (
              sorted.reduce((acc, m) => acc + m.metrics.consensusScore, 0) /
              sorted.length
            ).toFixed(1)
          )
        : 0;

    const maxHiddenGem =
      sorted.length > 0
        ? Math.max(...sorted.map((m) => m.metrics.hiddenGemScore))
        : 0;

    return {
      ...region,
      movies: sorted,
      primaryCount,
      avgConsensus,
      maxHiddenGem,
    };
  });
}

export const RESOLVED_ATLAS_REGIONS: ResolvedAtlasRegion[] =
  resolveAtlasRegions(CURATED_MOVIES);

export interface CinemaEra {
  id: string;
  label: string;
  rangeLabel: string;
  startYear: number;
  endYear: number;
  tagline: string;
}

export const CINEMA_ERAS: CinemaEra[] = [
  {
    id: "classic",
    label: "1950s–80s",
    rangeLabel: "1957–1989",
    startYear: 1957,
    endYear: 1989,
    tagline: "影史丰碑与雕刻时光",
  },
  {
    id: "nineties",
    label: "1990s",
    rangeLabel: "1990–1999",
    startYear: 1990,
    endYear: 1999,
    tagline: "世纪末霓虹与心理暗流",
  },
  {
    id: "aughts",
    label: "2000s",
    rangeLabel: "2000–2009",
    startYear: 2000,
    endYear: 2009,
    tagline: "新世纪世界电影黄金十年",
  },
  {
    id: "tens",
    label: "2010s",
    rangeLabel: "2010–2019",
    startYear: 2010,
    endYear: 2019,
    tagline: "作者美学与亚洲影坛席卷全球",
  },
  {
    id: "twenties",
    label: "2020s",
    rangeLabel: "2020–2025",
    startYear: 2020,
    endYear: 2025,
    tagline: "当代新锐与高分遗珠爆发",
  },
];

export function getTimelineMovies(
  pool: EnrichedMovie[] = CURATED_MOVIES
): EnrichedMovie[] {
  return [...pool].sort(
    (a, b) =>
      a.year - b.year || b.metrics.consensusScore - a.metrics.consensusScore
  );
}
