import { CURATED_MOVIES } from "@/data/curated-movies";
import { EnrichedMovie } from "@/types/movie";

export type AtlasRegionId =
  | "taiwan"
  | "hong-kong"
  | "china-mainland"
  | "japan"
  | "south-korea"
  | "iran"
  | "turkey-mideast"
  | "nordic"
  | "france-benelux"
  | "spain"
  | "italy"
  | "uk"
  | "germany-east"
  | "mexico"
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
      "从阿巴斯极简公路诗到法哈蒂道德钟表与《小鞋子》的清澈童年，伊朗电影屡次以最克制的笔触惊艳全球。",
    accentColor: "#38BDF8",
    labelOffset: [12, 6],
  },
  {
    id: "turkey-mideast",
    name: "土耳其与中东",
    englishName: "Turkey & Middle East",
    cityTag: "安纳托利亚 / 贝鲁特",
    coordinates: [35.2, 38.9],
    isoIds: ["792", "422"],
    countryMatches: ["土耳其", "黎巴嫩"],
    cinemaSignature:
      "锡兰在安纳托利亚雪原与长夜中铺开契诃夫式油画长卷，黎巴嫩则以直击灵魂的现实主义催泪力作震撼戛纳。",
    accentColor: "#F59E0B",
    labelOffset: [-12, 16],
  },
  {
    id: "nordic",
    name: "北欧",
    englishName: "Nordic Cinema",
    cityTag: "哥本哈根 / 奥斯陆 / 斯德哥尔摩",
    coordinates: [13.5, 60.5],
    isoIds: ["208", "578", "752"],
    countryMatches: ["丹麦", "挪威", "瑞典"],
    cinemaSignature:
      "从伯格曼的灵魂华宴到温特伯格与提尔的冷冽人性解剖，北欧电影始终散发着清澈锐利的思想光泽。",
    accentColor: "#60A5FA",
    labelOffset: [12, -8],
  },
  {
    id: "france-benelux",
    name: "法国与比荷",
    englishName: "French & Benelux Cinema",
    cityTag: "巴黎 / 布鲁塞尔 · 戛纳主场",
    coordinates: [2.8, 47.6],
    isoIds: ["250", "056", "528", "442"],
    countryMatches: ["法国", "比利时", "荷兰", "卢森堡"],
    cinemaSignature:
      "从特吕弗、瓦尔达新浪潮血脉，到当代女性凝视与精密法庭解剖，法语区与比荷作者持续定义艺术电影高度。",
    accentColor: "#F472B6",
    labelOffset: [-14, 12],
  },
  {
    id: "spain",
    name: "西班牙",
    englishName: "Spanish Cinema",
    cityTag: "马德里 / 巴塞罗那 · 反转悬疑",
    coordinates: [-3.7, 40.4],
    isoIds: ["724"],
    countryMatches: ["西班牙"],
    cinemaSignature:
      "以层层嵌套的高能悬疑反转与暗黑成人童话闻名世界，剧本节奏与哥特想象力独树一帜。",
    accentColor: "#FB7185",
    labelOffset: [-12, 10],
  },
  {
    id: "italy",
    name: "意大利",
    englishName: "Italian Cinema",
    cityTag: "罗马 / 西西里 · 胶片与浪漫",
    coordinates: [12.6, 42.8],
    isoIds: ["380"],
    countryMatches: ["意大利"],
    cinemaSignature:
      "从《天堂电影院》的西西里放映室、《美丽人生》的父爱丰碑，到索伦蒂诺与罗尔瓦赫尔的浮世魔幻诗篇。",
    accentColor: "#EAB308",
    labelOffset: [12, 10],
  },
  {
    id: "uk",
    name: "英国",
    englishName: "British Cinema",
    cityTag: "伦敦 / 苏格兰 · 克制与先锋",
    coordinates: [-2.8, 54.4],
    isoIds: ["826", "372"],
    countryMatches: ["英国", "爱尔兰"],
    cinemaSignature:
      "既有夏洛特·威尔斯极具私密记忆温度的独立佳作，也有阿方索·卡隆与格雷泽颠覆视听边界的冷峻实验。",
    accentColor: "#A78BFA",
    labelOffset: [-14, -10],
  },
  {
    id: "germany-east",
    name: "德波东欧与俄语影史",
    englishName: "Central & Eastern Europe",
    cityTag: "华沙 / 布达佩斯 / 莫斯科",
    coordinates: [24.0, 52.8],
    isoIds: ["276", "616", "643", "642", "348", "688", "807", "428"],
    countryMatches: [
      "德国",
      "波兰",
      "苏联",
      "俄罗斯",
      "罗马尼亚",
      "匈牙利",
      "南斯拉夫",
      "北马其顿",
      "拉脱维亚",
    ],
    cinemaSignature:
      "囊括塔可夫斯基“雕刻时光”、基耶斯洛夫斯基蓝白红三部曲、罗马尼亚新浪潮、波兰黑白美学与匈牙利巴尔干奇作。",
    accentColor: "#A3E635",
    labelOffset: [14, -4],
  },
  {
    id: "mexico",
    name: "墨西哥",
    englishName: "Mexican Cinema",
    cityTag: "墨西哥城 · 拉美三杰传奇",
    coordinates: [-102.5, 23.6],
    isoIds: ["484"],
    countryMatches: ["墨西哥"],
    cinemaSignature:
      "卡隆、伊纳里图与德尔·托罗以黑白史诗、多线生猛叙事与暗黑奇幻将墨西哥电影推向奥斯卡与威尼斯之巅。",
    accentColor: "#34D399",
    labelOffset: [-12, 12],
  },
  {
    id: "argentina",
    name: "阿根廷与安第斯",
    englishName: "Argentine & Andean Cinema",
    cityTag: "布宜诺斯艾利斯 / 波哥大",
    coordinates: [-63.6, -35.4],
    isoIds: ["032", "170", "152", "604"],
    countryMatches: ["阿根廷", "哥伦比亚", "智利", "秘鲁"],
    cinemaSignature:
      "把足球场一镜到底深情悬疑、顶级黑色复仇喜剧与黑白亚马逊丛林史诗编织成最迷人的南美银幕图景。",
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
    rangeLabel: "1950–1989",
    startYear: 1950,
    endYear: 1989,
    tagline: "影史丰碑与大师原点",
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
    id: "early-twenties",
    label: "2020–23",
    rangeLabel: "2020–2023",
    startYear: 2020,
    endYear: 2023,
    tagline: "当代作者美学与高分遗珠涌现",
  },
  {
    id: "latest",
    label: "2024–26",
    rangeLabel: "2024–2026",
    startYear: 2024,
    endYear: 2026,
    tagline: "最新三大影展、奥斯卡与年度新锐",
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
