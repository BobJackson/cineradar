import { selectPrimaryTrailer } from "@/lib/trailer";
import { MovieTrailer, TrailerCandidate } from "@/types/movie";

/**
 * Raw verified official trailer candidates per curated movie.
 * Several films intentionally retain multiple trailer candidates (e.g. 4K remaster,
 * international trailer, theatrical trailer, teaser) so the selection engine below
 * deterministically deduplicates and keeps strictly ONE best trailer per movie.
 */
export const CURATED_TRAILER_CANDIDATES: Record<string, TrailerCandidate[]> = {
  "burning-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1Ep411Z7hE",
      "cid": 39113502,
      "title": "【中字】李沧东新作戛纳口碑爆发 《燃烧》预告片",
      "durationSec": 77,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ry4y1a7EA",
      "title": "《燃烧》主预告片",
      "durationSec": 80,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 547
    },
    {
      "provider": "bilibili",
      "videoId": "BV1oKa8zkEyd",
      "title": "《BURNING PALMS》TRAILER  《燃烧的棕榈》预告片 2011",
      "durationSec": 134,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 58
    }
  ],
  "aftersun-2022": [
    {
      "provider": "bilibili",
      "videoId": "BV1JV4y1T7gx",
      "cid": 845212341,
      "title": "【预告】A24 夏洛特·威尔斯 - 晒后假日 Aftersun",
      "durationSec": 111,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1nV4y1N7uw",
      "title": "【预告片|中字】晒后假日 AFTERSUN",
      "durationSec": 131,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 9678
    }
  ],
  "yi-yi-2000": [
    {
      "provider": "bilibili",
      "videoId": "BV1jDucz6E5B",
      "cid": 31018385804,
      "title": "杨德昌《一一》25周年4K修复法国上映宣传片 CarlottaFilms",
      "durationSec": 130,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160
    },
    {
      "provider": "bilibili",
      "videoId": "BV1NQ4y1T7Tw",
      "title": "杨德昌电影《一一》个人剪辑预告片",
      "durationSec": 137,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 471
    },
    {
      "provider": "bilibili",
      "videoId": "BV16t4y1k7NS",
      "title": "《一一》台版中字预告片",
      "durationSec": 122,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 1469
    }
  ],
  "cure-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1B341127Dd",
      "cid": 413445216,
      "title": "黑泽清 《X圣治》Janus Films 4k修复版预告片 1080P",
      "durationSec": 121,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160
    },
    {
      "provider": "bilibili",
      "videoId": "BV1W8411y7Hf",
      "title": "[Janus Films] 1997 黑泽清 X圣治 (New 4K trailer)",
      "durationSec": 121,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 134
    },
    {
      "provider": "bilibili",
      "videoId": "BV1LbVC6JE15",
      "title": "《X圣治》1997「黑泽清」｜CC蓝光预告",
      "durationSec": 118,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 1764
    }
  ],
  "perfect-days-2023": [
    {
      "provider": "bilibili",
      "videoId": "BV1Fu4y1V7Tb",
      "cid": 1352978154,
      "title": "文德斯《完美的日子》中字预告片",
      "durationSec": 115,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1TL7J61Euf",
      "title": "[1080P]完美的日子(2023)预告片",
      "durationSec": 107,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 74
    },
    {
      "provider": "bilibili",
      "videoId": "BV1SQDHYLErP",
      "title": "【4K】|《完美的日子 Perfect Days》| 2024 | 预告片",
      "durationSec": 118,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 109
    }
  ],
  "portrait-of-a-lady-on-fire-2019": [
    {
      "provider": "bilibili",
      "videoId": "BV1MJ411T7HU",
      "cid": 119656212,
      "title": "预告片.燃烧女子的肖像.Portrait of a Lady on Fire Movie.1080p.中英双字.悸花字幕组",
      "durationSec": 111,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "drive-my-car-2021": [
    {
      "provider": "bilibili",
      "videoId": "BV177HSz6E8L",
      "cid": 32279825884,
      "title": "《驾驶我的车》2021「滨口龙介」｜CC蓝光预告",
      "durationSec": 117,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "incendies-2010": [
    {
      "provider": "bilibili",
      "videoId": "BV1Ru411s7eo",
      "cid": 1145002055,
      "title": "《焦土之城》最新电影预告",
      "durationSec": 139,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "coherence-2013": [
    {
      "provider": "bilibili",
      "videoId": "BV1Ze6GYzErS",
      "cid": 27616348256,
      "title": "[1080P]彗星来的那一夜(2013)预告片",
      "durationSec": 108,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1354y1i7K8",
      "title": "《彗星来的那一夜》个人预告",
      "durationSec": 109,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 560
    },
    {
      "provider": "bilibili",
      "videoId": "BV1iq4y1z7GP",
      "title": "彗星来的那一夜 中文版正式电影预告",
      "durationSec": 123,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 1524
    }
  ],
  "long-days-journey-into-night-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1at411S7wP",
      "cid": 66079653,
      "title": "电影《地球最后的夜晚》发布“甜言蜜语”版预告【毕赣自编自导，汤唯、黄觉、李鸿其、陈永忠等主演，张艾嘉特别出演】",
      "durationSec": 113,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Rb411P7AE",
      "title": "《地球最后的夜晚》 定档预告片",
      "durationSec": 76,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 3045
    }
  ],
  "babylon-2022": [
    {
      "provider": "bilibili",
      "videoId": "BV1Ft4y1j7Ub",
      "cid": 832562279,
      "title": "年度期待看嗨了！皮特+罗比！爱乐之城导演R级《巴比伦》首曝预告",
      "durationSec": 154,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "under-the-skin-2013": [
    {
      "provider": "bilibili",
      "videoId": "BV16H4y1P79T",
      "cid": 1509130785,
      "title": "2013-皮囊之下-【预告片】",
      "durationSec": 124,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "in-the-mood-for-love-2000": [
    {
      "provider": "bilibili",
      "videoId": "BV1Wz4y1Z7J8",
      "cid": 239132607,
      "title": "《花样年华》20周年4K修复版预告片",
      "durationSec": 115,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160
    },
    {
      "provider": "bilibili",
      "videoId": "BV1mVAaeNELa",
      "title": "花样年华 | 官方预告片 | 20 周年修复版",
      "durationSec": 85,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 1632
    },
    {
      "provider": "bilibili",
      "videoId": "BV1wW4y1Z7WY",
      "title": "2000年《花样年华》法国预告片",
      "durationSec": 112,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 49821
    }
  ],
  "parasite-2019": [
    {
      "provider": "bilibili",
      "videoId": "BV1K1DZBvEa3",
      "cid": 37380490274,
      "title": "[1080P]寄生虫(2019)预告片",
      "durationSec": 73,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1xUTf6FEsj",
      "title": "[1080P]寄生虫(2019)预告片3",
      "durationSec": 113,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 212
    },
    {
      "provider": "bilibili",
      "videoId": "BV1T1DZBiE4y",
      "title": "[1080P]寄生虫(2019)预告片2",
      "durationSec": 90,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 127
    }
  ],
  "the-hunt-2012": [
    {
      "provider": "bilibili",
      "videoId": "BV1fQoUYDEf7",
      "cid": 29054144347,
      "title": "《狩猎》2012「年度最佳」｜美版蓝光预告",
      "durationSec": 119,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "a-separation-2011": [
    {
      "provider": "bilibili",
      "videoId": "BV1Ef4y147LD",
      "cid": 304289653,
      "title": "《一次别离》预告片",
      "durationSec": 117,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV13v411h7ob",
      "title": "《一次别离》中文推理预告片 悬念升级真相待揭",
      "durationSec": 66,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 90
    }
  ],
  "the-lives-of-others-2006": [
    {
      "provider": "bilibili",
      "videoId": "BV1vW411y7o4",
      "cid": 58298032,
      "title": "《窃听风暴/Das Leben der Andere》预告",
      "durationSec": 109,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "a-sun-2019": [
    {
      "provider": "bilibili",
      "videoId": "BV1pJ411J7gn",
      "cid": 142825957,
      "title": "阳光普照高清预告 /许光汉 期待 1月24号在Netflix释出",
      "durationSec": 125,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-secret-in-their-eyes-2009": [
    {
      "provider": "bilibili",
      "videoId": "BV1v64y167et",
      "cid": 351055152,
      "title": "谜一样的双眼 预告片 El secreto de sus ojos (AKA: The Secret in Their Eyes) (2009) Trailer",
      "durationSec": 83,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1154y1h7G7",
      "title": "《谜一样的双眼》中文预告片 基德曼罗伯茨飙演技",
      "durationSec": 54,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 192
    },
    {
      "provider": "bilibili",
      "videoId": "BV14a1DzpEEn",
      "title": "凤凰卫视电影台  好莱坞影院《谜一样的双眼／沉默的双眼／谜情追凶(Secret in Their Eyes 2015)》宣传片",
      "durationSec": 36,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 142
    }
  ],
  "memories-of-murder-2003": [
    {
      "provider": "bilibili",
      "videoId": "BV1gt2tYHE6A",
      "cid": 26206798364,
      "title": "《杀人回忆》2003「奉俊昊」｜CC蓝光预告",
      "durationSec": 124,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV16h411Z7En",
      "title": "《杀人回忆》预告片",
      "durationSec": 122,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 2730
    },
    {
      "provider": "bilibili",
      "videoId": "BV1FJ4m1Y7Tx",
      "title": "《杀人回忆》预告剪辑",
      "durationSec": 200,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 444
    }
  ],
  "mulholland-drive-2001": [
    {
      "provider": "bilibili",
      "videoId": "BV1Wh411H7rD",
      "cid": 421801048,
      "title": "2001年大卫·林奇经典电影《穆赫兰道》全新英国4K UHD蓝光预告片",
      "durationSec": 170,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160
    },
    {
      "provider": "bilibili",
      "videoId": "BV17ptZeHEqo",
      "title": "《穆赫兰道》2001「大卫林奇」｜CC蓝光预告",
      "durationSec": 101,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 805
    }
  ],
  "decision-to-leave-2022": [
    {
      "provider": "bilibili",
      "videoId": "BV1vR4y1A7f9",
      "cid": 716556164,
      "title": "汤唯 x 朴赞郁导演！韩国爱情悬疑《分手的决心》国际预告，入围戛纳主竞赛！",
      "durationSec": 86,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV17V4y1M7JQ",
      "title": "分手的决心预告",
      "durationSec": 112,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 653
    }
  ],
  "spirited-away-2001": [
    {
      "provider": "bilibili",
      "videoId": "BV174411L7bF",
      "cid": 93384012,
      "title": "《千与千寻》内地定档6月21，官方中字预告",
      "durationSec": 89,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1h4411s7j9",
      "title": "《千与千寻》定档19.6.21官方宣传片",
      "durationSec": 89,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 111734
    },
    {
      "provider": "bilibili",
      "videoId": "BV1M4411M7bq",
      "title": "《千与千寻》定档预告1080p官方原版最高画质",
      "durationSec": 89,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 26848
    }
  ],
  "city-of-god-2002": [
    {
      "provider": "bilibili",
      "videoId": "BV1DX4y1G7ut",
      "cid": 304010952,
      "title": "《上帝之城》预告片",
      "durationSec": 118,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV15FnB6nE2o",
      "title": "《CIDADE DE DEUS》TRAILER  《上帝之城》预告片 2002",
      "durationSec": 64,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 12
    }
  ],
  "12-angry-men-1957": [
    {
      "provider": "bilibili",
      "videoId": "BV1u4411p7Yj",
      "cid": 94796891,
      "title": "十二怒汉 预告片 12 Angry Men (1957) Theatrical Trailer",
      "durationSec": 136,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1pKybYiEES",
      "title": "《十二怒汉》1957「柏林金熊」｜CC蓝光预告",
      "durationSec": 133,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 539
    },
    {
      "provider": "bilibili",
      "videoId": "BV12T4y1G7wo",
      "title": "十二怒汉1957自制预告",
      "durationSec": 150,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 1172
    }
  ],
  "tenet-2020": [
    {
      "provider": "bilibili",
      "videoId": "BV1BA411q7oy",
      "cid": 193797601,
      "title": "【4K】9月4日公映《信条TENET》最新预告片！",
      "durationSec": 175,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Hv411z78v",
      "title": "《信条》正式中文预告片(2020)",
      "durationSec": 172,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 216
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Q54y1J7Mc",
      "title": "《信条》(2020) 预告片音乐",
      "durationSec": 131,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 638
    }
  ],
  "chungking-express-1994": [
    {
      "provider": "bilibili",
      "videoId": "BV16T4y1M7kT",
      "cid": 268216163,
      "title": "王家卫经典作《重庆森林》首曝4K修复版预告",
      "durationSec": 163,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Ty4y1t7aR",
      "title": "重庆森林  CC版4K修复蓝光预告片",
      "durationSec": 200,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 1583
    },
    {
      "provider": "bilibili",
      "videoId": "BV1wb411q7Ww",
      "title": "重庆森林 预告片",
      "durationSec": 170,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 2008
    }
  ],
  "close-2022": [
    {
      "provider": "bilibili",
      "videoId": "BV12W4y1N7BM",
      "cid": 934333379,
      "title": "「亲密」Close (2022) 台湾中字预告",
      "durationSec": 111,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV11x4y117gM",
      "title": "[1080P]亲密(2022)预告片",
      "durationSec": 113,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 249
    }
  ],
  "past-lives-2023": [
    {
      "provider": "bilibili",
      "videoId": "BV1ch4y1V7yT",
      "cid": 1161640026,
      "title": "MTC93今年最高分！A24高口碑爱情片《过往人生》预告，青梅竹马20年后重逢！",
      "durationSec": 159,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Ss4y1b71J",
      "title": "「过往人生」Past Lives‎ (2023) 首支预告",
      "durationSec": 146,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 11086
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Mz421d7Jj",
      "title": "[1080P]过往人生(2023)预告片",
      "durationSec": 148,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 496
    }
  ],
  "shoplifters-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1os411w76h",
      "cid": 48025019,
      "title": "《小偷家族》 中字预告片",
      "durationSec": 111,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1vs411N7pM",
      "title": "戛纳最佳影片《小偷家族》预告~",
      "durationSec": 99,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 91095
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Bs411c7Vu",
      "title": "《小偷家族》终极预告片",
      "durationSec": 126,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 2961
    }
  ],
  "stalker-1979": [
    {
      "provider": "bilibili",
      "videoId": "BV16axkeGENz",
      "cid": 26054755884,
      "title": "潜行者 安德烈•塔可夫斯基导演电影 七年前重映预告片 Film at Lincoln Center",
      "durationSec": 121,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1kQCYzZEDg",
      "title": "⟨潜行者mod⟩FWR武器包SoC经典版 发布宣传片",
      "durationSec": 137,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 330
    }
  ],
  "paprika-2006": [
    {
      "provider": "bilibili",
      "videoId": "BV1JXXoBZEmt",
      "cid": 37083547490,
      "title": "《红辣椒》2006「今敏」｜美版蓝光预告",
      "durationSec": 105,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1AupvzCEXh",
      "title": "[1080P]红辣椒(2006)预告片",
      "durationSec": 84,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 1244
    },
    {
      "provider": "bilibili",
      "videoId": "BV1St42177Ne",
      "title": "红辣椒,Paprika(1991电影) 预告片",
      "durationSec": 90,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 44587
    }
  ],
  "the-zone-of-interest-2023": [
    {
      "provider": "bilibili",
      "videoId": "BV1wN4y1v7bo",
      "cid": 1398166843,
      "title": "乔纳森格雷泽《利益区域》中字预告片",
      "durationSec": 66,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1aj421D7sC",
      "title": "奥斯卡最佳影片提名！91分二战纳粹题材《利益区域》正式预告，年度必看！",
      "durationSec": 81,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 75860
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Uj421D7cn",
      "title": "奥斯维辛集中营实地取景！A24高口碑冲奥片《利益区域》预告，戛纳评审团大奖！",
      "durationSec": 65,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 115367
    }
  ],
  "monster-2023": [
    {
      "provider": "bilibili",
      "videoId": "BV1UL411f7Wz",
      "cid": 1143377862,
      "title": "坂本龙一配乐！是枝裕和×坂元裕二《怪物》正式预告，入围戛纳主竞赛！安藤樱+永山瑛太",
      "durationSec": 93,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Xh4y167u7",
      "title": "《怪物》—— 是枝裕和 预告片",
      "durationSec": 146,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 50920
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Za4y1N7Sw",
      "title": "【电影预告】《怪物》正式预告片",
      "durationSec": 189,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 10982
    }
  ],
  "the-handmaiden-2016": [
    {
      "provider": "bilibili",
      "videoId": "BV1Xs411q7jZ",
      "cid": 7379865,
      "title": "朴赞郁导演电影新作《小姐》国际版预告",
      "durationSec": 56,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1P84y1F7Ky",
      "title": "《小姐》国际版预告",
      "durationSec": 57,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 24673
    }
  ],
  "a-brighter-summer-day-1991": [
    {
      "provider": "bilibili",
      "videoId": "BV1Vz4y1m7vK",
      "cid": 304443299,
      "title": "《牯岭街少年杀人事件》预告 25周年纪念4K重映",
      "durationSec": 77,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Kx411Y7SP",
      "title": "《牯岭街少年杀人事件》中影25周年重映预告",
      "durationSec": 77,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 63623
    },
    {
      "provider": "bilibili",
      "videoId": "BV1NW41147Gp",
      "title": "牯岭街少年杀人事件 杨德昌 台湾重映版 预告",
      "durationSec": 77,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 929
    }
  ],
  "everything-everywhere-all-at-once-2022": [
    {
      "provider": "bilibili",
      "videoId": "BV1n3411W7gy",
      "cid": 548693000,
      "title": "杨紫琼《瞬息全宇宙》（妈的多重宇宙）中字预告（0325北美上映）",
      "durationSec": 164,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV1QR4y1G7JJ",
      "title": "多元宇宙的杨紫琼合体！A24科幻动作片《瞬息全宇宙》预告，瑞士军刀男导演！",
      "durationSec": 164,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 591450
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Wc411B7Vv",
      "title": "[1080P]瞬息全宇宙(2022)预告片",
      "durationSec": 164,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "views": 557
    }
  ],
  "anatomy-of-a-fall-2023": [
    {
      "provider": "youtube",
      "videoId": "rVlvofBP1aU",
      "title": "Anatomy of a Fall — Official Trailer",
      "durationSec": 138,
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "stalker-alt-tokyo-godfathers-2003": [
    {
      "provider": "youtube",
      "videoId": "ZL_2E-HfIZY",
      "title": "Tokyo Godfathers — Official GKIDS Subtitled Trailer",
      "durationSec": 112,
      "language": "ja",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-tree-of-life-2011": [
    {
      "provider": "youtube",
      "videoId": "WXhpiUyqQiQ",
      "title": "The Tree of Life — Official HD Trailer",
      "durationSec": 148,
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "youtube",
      "videoId": "Igq4jjwW7_8",
      "title": "The Tree of Life — Alternate Theatrical Trailer",
      "durationSec": 145,
      "language": "en",
      "official": false,
      "type": "trailer",
      "resolution": 720
    }
  ],
  "the-worst-person-in-the-world-2021": [
    {
      "provider": "youtube",
      "videoId": "gvmd6Z0Vz4I",
      "title": "The Worst Person in the World — Official Trailer",
      "durationSec": 134,
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "an-elephant-sitting-still-2018": [
    {
      "provider": "youtube",
      "videoId": "gU9yP_Q7G_k",
      "title": "An Elephant Sitting Still — Official International Trailer",
      "durationSec": 124,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "la-chimera-2023": [
    {
      "provider": "youtube",
      "videoId": "DG0M8vJgltw",
      "title": "La Chimera — Official Trailer",
      "durationSec": 126,
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ]
};

/**
 * Strictly ONE winning official trailer per curated movie.
 */
export const CURATED_PRIMARY_TRAILERS: Record<string, MovieTrailer> =
  Object.fromEntries(
    Object.entries(CURATED_TRAILER_CANDIDATES)
      .map(([movieId, candidates]) => [
        movieId,
        selectPrimaryTrailer(candidates),
      ])
      .filter((pair): pair is [string, MovieTrailer] => pair[1] !== null)
  );
