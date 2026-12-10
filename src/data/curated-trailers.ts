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
  ],
  "free-solo-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV164411B7yo",
      "cid": 113785480,
      "title": "电影《徒手攀岩》Free Solo 预告片 最终版",
      "durationSec": 122,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 8734
    },
    {
      "provider": "bilibili",
      "videoId": "BV1St411o7v6",
      "cid": 60138149,
      "title": "Free Solo 预告片",
      "durationSec": 148,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 3140
    }
  ],
  "searching-for-sugar-man-2012": [
    {
      "provider": "bilibili",
      "videoId": "BV1pBxfzQEhT",
      "cid": 32913360331,
      "title": "[1080P]寻找小糖人(2012)预告片",
      "durationSec": 141,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 105
    }
  ],
  "fire-of-love-2022": [
    {
      "provider": "bilibili",
      "videoId": "BV1XF411f7Zz",
      "cid": 1226749343,
      "title": "《火山挚恋》 预告片",
      "durationSec": 129,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 83
    },
    {
      "provider": "bilibili",
      "videoId": "BV19G4y147Jw",
      "cid": 887183195,
      "title": "浪漫！震撼！夫妻记录全球火山喷发直至丧命！8.8分纪录片《火山挚恋》预告",
      "durationSec": 132,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1185651
    }
  ],
  "honeyland-2019": [
    {
      "provider": "bilibili",
      "videoId": "BV1C54y1Q7zG",
      "cid": 185231200,
      "title": "【纪录片】《蜂蜜之地》预告片",
      "durationSec": 125,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 63749
    }
  ],
  "four-springs-2017": [
    {
      "provider": "bilibili",
      "videoId": "BV1YV411v7hv",
      "cid": 303724835,
      "title": "《四个春天》预告片",
      "durationSec": 71,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 6383
    },
    {
      "provider": "bilibili",
      "videoId": "BV11q421F7a3",
      "cid": 1499702226,
      "title": "【黄渤】旁白 电影《四个春天》预告",
      "durationSec": 102,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 683
    }
  ],
  "jiro-dreams-of-sushi-2011": [
    {
      "provider": "bilibili",
      "videoId": "BV1M7411j7TW",
      "cid": 153891090,
      "title": "#预告 寿司之神 Jiro Dreams of Sushi (2011)",
      "durationSec": 229,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 433
    }
  ],
  "last-train-home-2009": [
    {
      "provider": "bilibili",
      "videoId": "BV1Yu41117mQ",
      "cid": 490870948,
      "title": "预告：归途列车（CC字幕）",
      "durationSec": 126,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 262
    },
    {
      "provider": "bilibili",
      "videoId": "BV1LZCBzFEeV",
      "cid": 44319640318,
      "title": "【圣诞微短剧】最后一班回家的列车 预告1：约定（英文版）The Last Train Home",
      "durationSec": 29,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 0
    }
  ],
  "the-cove-2009": [
    {
      "provider": "bilibili",
      "videoId": "BV1ky4y1J73Q",
      "cid": 304311845,
      "title": "《海豚湾》预告片",
      "durationSec": 120,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 370
    }
  ],
  "arrival-2016": [
    {
      "provider": "bilibili",
      "videoId": "BV1Rs411r7pv",
      "cid": 9515993,
      "title": "【1080P】科幻电影《降临》正式预告片",
      "durationSec": 152,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 58666
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ms411k7Gm",
      "cid": 9740783,
      "title": "【预告片】Arrival.降临.中英双语字幕 (2016)【冰冰字幕组双语听译】",
      "durationSec": 151,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4223
    },
    {
      "provider": "bilibili",
      "videoId": "BV1hv411b7Hf",
      "cid": 264421410,
      "title": "韩剧《女神降临》中文字幕超长版预告篇",
      "durationSec": 239,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2250
    }
  ],
  "ex-machina-2014": [
    {
      "provider": "bilibili",
      "videoId": "BV1oX4y157Bq",
      "cid": 302607159,
      "title": "《机械姬》中文预告片 女机器人假面掩饰心灵难测",
      "durationSec": 125,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 410
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Rnq5BRE4p",
      "cid": 34798962741,
      "title": "2014-机械姬-【预告片】",
      "durationSec": 151,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 97
    }
  ],
  "children-of-men-2006": [
    {
      "provider": "bilibili",
      "videoId": "BV1L44y1r7Wo",
      "cid": 342685026,
      "title": "预告：人类之子（中文字幕）",
      "durationSec": 147,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 771
    },
    {
      "provider": "bilibili",
      "videoId": "BV19x41187fG",
      "cid": 18776292,
      "title": "【预告片】人类之子Children of Men 2006",
      "durationSec": 146,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1340
    },
    {
      "provider": "bilibili",
      "videoId": "BV1vp4y1n7nJ",
      "cid": 302875502,
      "title": "《人类之子》预告 克里夫·欧文守护人类最后希望",
      "durationSec": 147,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 86
    }
  ],
  "gattaca-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1MR4y1b7kr",
      "cid": 447060147,
      "title": "《千钧一发》预告片",
      "durationSec": 148,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 722
    },
    {
      "provider": "bilibili",
      "videoId": "BV1At411i7p9",
      "cid": 67042206,
      "title": "《千钧一发》 预告片",
      "durationSec": 93,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1486
    }
  ],
  "2001-a-space-odyssey-1968": [
    {
      "provider": "bilibili",
      "videoId": "BV1Z4411w7Hv",
      "cid": 100863874,
      "title": "2001太空漫游 原版 预告片 2001: A Space Odyssey (1968) Trailer",
      "durationSec": 112,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1307
    },
    {
      "provider": "bilibili",
      "videoId": "BV1cD4y1X7Hh",
      "cid": 258238153,
      "title": "《2001：太空漫游》重映版预告片中英双语字幕",
      "durationSec": 169,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 954
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ax411P79X",
      "cid": 2576622,
      "title": "重映《2001：太空漫游》超清预告片",
      "durationSec": 119,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 15325
    }
  ],
  "akira-1988": [
    {
      "provider": "bilibili",
      "videoId": "BV1LM4CerE8x",
      "cid": 25829444654,
      "title": "【预告片】阿基拉 Akira (1988) ·【4K 35mm Scan】",
      "durationSec": 78,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 262
    },
    {
      "provider": "bilibili",
      "videoId": "BV1tP4y1t7sc",
      "cid": 425662056,
      "title": "【4K】1988年《阿基拉(Akira)》预告片 AI修复画质增强版",
      "durationSec": 69,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 56326
    }
  ],
  "predestination-2014": [
    {
      "provider": "bilibili",
      "videoId": "BV1V54y1V7a4",
      "cid": 342027303,
      "title": "前目的地 预告片",
      "durationSec": 214,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 712
    },
    {
      "provider": "bilibili",
      "videoId": "BV1rx41127VC",
      "cid": 16919958,
      "title": "《前目的地 / Predestination》1080P预告片",
      "durationSec": 90,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4801
    }
  ],
  "annihilation-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1ZW41147uu",
      "cid": 32795224,
      "title": "口碑炸裂科幻巨制《湮灭》最终预告片，豆瓣IMDB双8分+",
      "durationSec": 151,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 142750
    },
    {
      "provider": "bilibili",
      "videoId": "BV1T7421T7hy",
      "cid": 1424898471,
      "title": "2018-湮灭-【预告片】",
      "durationSec": 151,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 112
    }
  ],
  "triangle-2009": [
    {
      "provider": "bilibili",
      "videoId": "BV137Me6MEAj",
      "cid": 39749222790,
      "title": "【IGN】电影《恐怖游轮》定档预告",
      "durationSec": 104,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 278430
    },
    {
      "provider": "bilibili",
      "videoId": "BV1dW411X7Bn",
      "cid": 51663016,
      "title": "恐怖游轮 Triangle (2009) 预告片",
      "durationSec": 134,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 3535
    },
    {
      "provider": "bilibili",
      "videoId": "BV1tb411A7ZH",
      "cid": 61095875,
      "title": "恐怖游轮预告片",
      "durationSec": 104,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2020
    }
  ],
  "eternal-sunshine-2004": [
    {
      "provider": "bilibili",
      "videoId": "BV1HW41187GK",
      "cid": 28512607,
      "title": "《暖暖内含光》预告片",
      "durationSec": 116,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1071
    }
  ],
  "the-truman-show-1998": [
    {
      "provider": "bilibili",
      "videoId": "BV1bx411X7yp",
      "cid": 100343165,
      "title": "《楚门的世界》预告片",
      "durationSec": 138,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 5545
    },
    {
      "provider": "bilibili",
      "videoId": "BV1DW411B7bs",
      "cid": 29436713,
      "title": "【预告】《楚门的世界》预告向剪辑",
      "durationSec": 97,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4172
    },
    {
      "provider": "bilibili",
      "videoId": "BV13W411Q7vo",
      "cid": 52092255,
      "title": "楚门的世界 The Truman Show (1998) 预告片",
      "durationSec": 159,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 3946
    }
  ],
  "district-9-2009": [
    {
      "provider": "bilibili",
      "videoId": "BV1Bt411U7Kw",
      "cid": 62957297,
      "title": "【第九区】 预告片 大虾一去三年不复返",
      "durationSec": 109,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1584
    },
    {
      "provider": "bilibili",
      "videoId": "BV14W411Y7j6",
      "cid": 27753657,
      "title": "【预告片】第九区 District 9 - 2009",
      "durationSec": 251,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1004
    }
  ],
  "zodiac-2007": [
    {
      "provider": "bilibili",
      "videoId": "BV1zx411D7Nh",
      "cid": 16424057,
      "title": "【预告片】十二宫杀手 - Zodiac",
      "durationSec": 147,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2732
    },
    {
      "provider": "bilibili",
      "videoId": "BV1rC411x7fz",
      "cid": 1431897069,
      "title": "[1080P]十二宫(2007)预告片",
      "durationSec": 148,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 213
    }
  ],
  "the-invisible-guest-2016": [
    {
      "provider": "bilibili",
      "videoId": "BV16xT1eME8Z",
      "cid": 500001566757751,
      "title": "《看不见的客人》超级无敌好看的预告片",
      "durationSec": 151,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2059
    },
    {
      "provider": "bilibili",
      "videoId": "BV1A5411K7bq",
      "cid": 303993260,
      "title": "《看不见的客人》曝“谎谎相扣”版预告",
      "durationSec": 87,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1468
    },
    {
      "provider": "bilibili",
      "videoId": "BV13L4y1v77s",
      "cid": 393798471,
      "title": "第一次尝试练习剪电影预告片《看不见的客人》",
      "durationSec": 146,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4053
    }
  ],
  "oldboy-2003": [
    {
      "provider": "bilibili",
      "videoId": "BV1uG411L7rU",
      "cid": 867164685,
      "title": "韩国电影《老男孩》预告片",
      "durationSec": 132,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 474
    },
    {
      "provider": "bilibili",
      "videoId": "BV17b4y1R76G",
      "cid": 302745604,
      "title": "《老男孩》“梦想节操”预告 筷子兄弟离奇闯美",
      "durationSec": 124,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2036
    }
  ],
  "prisoners-2013": [
    {
      "provider": "bilibili",
      "videoId": "BV1GV4y1W7BC",
      "cid": 811870154,
      "title": "（佳片推荐）囚徒 预告片 2013",
      "durationSec": 145,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 232
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Mi4y1G7Aq",
      "cid": 220351845,
      "title": "中国首部关注被性侵儿童成年后生存现状故事电影《无辜囚徒》，发布终极预告，复仇还是原谅，这次一定找到答案！",
      "durationSec": 90,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1212
    }
  ],
  "the-wailing-2016": [
    {
      "provider": "bilibili",
      "videoId": "BV1ds411q7po",
      "cid": 7333979,
      "title": "【桃桃字幕组】哭声 2016【双语预告片】",
      "durationSec": 101,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 21764
    },
    {
      "provider": "bilibili",
      "videoId": "BV1LXadeZESR",
      "cid": 500001638593184,
      "title": "《哭声》2016「罗泓轸」｜美版蓝光预告",
      "durationSec": 109,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 215
    },
    {
      "provider": "bilibili",
      "videoId": "BV1yb4y1Z7wP",
      "cid": 347888339,
      "title": "高能慎入！鬼影导演+哭声导演！泰国恐怖片《灵媒》首曝预告",
      "durationSec": 115,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 410604
    }
  ],
  "coffin-in-the-mountain-2014": [
    {
      "provider": "bilibili",
      "videoId": "BV1bt4y137Yn",
      "cid": 790505477,
      "title": "【4K】国产悬疑第一《心迷宫》独家预告\"每个人心中都有块石头\"",
      "durationSec": 193,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 2174
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Ni4y1T7bt",
      "cid": 302409674,
      "title": "《心迷宫》曝终极预告片 “箭头人物”首度亮相",
      "durationSec": 101,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1059
    },
    {
      "provider": "bilibili",
      "videoId": "BV1qRxi6aEYP",
      "cid": 43185605600,
      "title": "一具尸体全村抢！高分悬疑神作改编《心迷宫之三重罪》预告，定档11.07",
      "durationSec": 79,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 71357
    }
  ],
  "confessions-2010": [
    {
      "provider": "bilibili",
      "videoId": "BV1Ds411v7dC",
      "cid": 8448498,
      "title": "告白（预告片） 2010年",
      "durationSec": 93,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 3954
    },
    {
      "provider": "bilibili",
      "videoId": "BV1X64y1m7FA",
      "cid": 327663371,
      "title": "许光汉哭腔告白章若楠《你的婚礼》终极版预告片",
      "durationSec": 124,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 534471
    }
  ],
  "the-chaser-2008": [
    {
      "provider": "bilibili",
      "videoId": "BV1Cx411G7Xi",
      "cid": 24097821,
      "title": "【预告片】追击者",
      "durationSec": 122,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1184
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Gi42197TR",
      "cid": 1477388206,
      "title": "2008年韩国高分犯罪悬疑惊栗片「追击者」中文字幕预告",
      "durationSec": 147,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 186
    }
  ],
  "wrath-of-silence-2017": [
    {
      "provider": "bilibili",
      "videoId": "BV1nW411u7dz",
      "cid": 35229485,
      "title": "电影《暴裂无声》终极预告",
      "durationSec": 81,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 8874
    },
    {
      "provider": "bilibili",
      "videoId": "BV1mB4y1j7YV",
      "cid": 858769366,
      "title": "《暴裂无声》伪预告片",
      "durationSec": 74,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 600
    },
    {
      "provider": "bilibili",
      "videoId": "BV1wK411u7Zw",
      "cid": 277529892,
      "title": "《暴裂无声》预告片",
      "durationSec": 124,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 441
    }
  ],
  "no-country-for-old-men-2007": [
    {
      "provider": "bilibili",
      "videoId": "BV1Dr4y1A7mi",
      "cid": 304298690,
      "title": "《老无所依》预告片",
      "durationSec": 152,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1194
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Xy421v748",
      "cid": 1469959095,
      "title": "2007-老无所依-【预告片】",
      "durationSec": 148,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 256
    }
  ],
  "the-prestige-2006": [
    {
      "provider": "bilibili",
      "videoId": "BV1oz4y127eJ",
      "cid": 302975682,
      "title": "《致命魔术》中文预告 巅峰幻术剧烈争斗生死对决",
      "durationSec": 154,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1250
    },
    {
      "provider": "bilibili",
      "videoId": "BV1qt411J76J",
      "cid": 104922948,
      "title": "《致命魔术》预告片",
      "durationSec": 91,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4608
    },
    {
      "provider": "bilibili",
      "videoId": "BV1PJ4m1t7GB",
      "cid": 1432830760,
      "title": "[1080P]致命魔术(2006)预告片",
      "durationSec": 101,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 348
    }
  ],
  "nightcrawler-2014": [
    {
      "provider": "bilibili",
      "videoId": "BV1kx41127gS",
      "cid": 16927924,
      "title": "《夜行者 / Nightcrawler》1080P预告片",
      "durationSec": 93,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2120
    },
    {
      "provider": "bilibili",
      "videoId": "BV1zs421P7ZV",
      "cid": 1529613466,
      "title": "2014-夜行者-【预告片】",
      "durationSec": 93,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 91
    }
  ],
  "se7en-1995": [
    {
      "provider": "bilibili",
      "videoId": "BV11tSgYMES7",
      "cid": 26859012163,
      "title": "《七宗罪》上映30周年！华纳发布 4K 修复IMAX版预告",
      "durationSec": 119,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 11696
    },
    {
      "provider": "bilibili",
      "videoId": "BV1iv41147Xh",
      "cid": 269668092,
      "title": "《七宗罪》预告片",
      "durationSec": 144,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1330
    }
  ],
  "the-silence-of-the-lambs-1991": [
    {
      "provider": "bilibili",
      "videoId": "BV1V525YXEkd",
      "cid": 26230588069,
      "title": "[1080P]沉默的羔羊(1991)预告片",
      "durationSec": 110,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 556
    },
    {
      "provider": "bilibili",
      "videoId": "BV17W41167nw",
      "cid": 56865023,
      "title": "沉默的羔羊 The Silence of the Lambs (1991) 预告片",
      "durationSec": 246,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2224
    },
    {
      "provider": "bilibili",
      "videoId": "BV1kt41197vc",
      "cid": 64685691,
      "title": "沉默的羔羊 【4K修复预告】",
      "durationSec": 97,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 1547
    }
  ],
  "gone-girl-2014": [
    {
      "provider": "bilibili",
      "videoId": "BV17U4y1s75i",
      "cid": 302734503,
      "title": "《消失的爱人》中文预告片 本·阿弗莱克疯狂寻妻",
      "durationSec": 154,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1415
    },
    {
      "provider": "bilibili",
      "videoId": "BV1kx41127p7",
      "cid": 16926151,
      "title": "《消失的爱人 / Gone Girl》1080P预告片",
      "durationSec": 251,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 9416
    }
  ],
  "shutter-island-2010": [
    {
      "provider": "bilibili",
      "videoId": "BV1Es411w7JQ",
      "cid": 48767526,
      "title": "《禁闭岛》预告片",
      "durationSec": 70,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 11435
    },
    {
      "provider": "bilibili",
      "videoId": "BV1y1421R7Ti",
      "cid": 1503608924,
      "title": "2010-禁闭岛-【预告片】",
      "durationSec": 151,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 168
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ZW411z7mU",
      "cid": 56759596,
      "title": "禁闭岛 Shutter Island (2010) 预告片",
      "durationSec": 149,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2617
    }
  ],
  "the-usual-suspects-1995": [
    {
      "provider": "bilibili",
      "videoId": "BV1knBKB2E4u",
      "cid": 34931149833,
      "title": "[1080P]非常嫌疑犯(1995)预告片",
      "durationSec": 145,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 63
    },
    {
      "provider": "bilibili",
      "videoId": "BV1vs41147Eh",
      "cid": 10903569,
      "title": "【预告片】非常嫌疑犯 1995",
      "durationSec": 144,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1775
    }
  ],
  "blade-runner-1982": [
    {
      "provider": "bilibili",
      "videoId": "BV1mbmQB3Ebb",
      "cid": 34709114875,
      "title": "[1080P]银翼杀手(1982)预告片",
      "durationSec": 152,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 93
    }
  ],
  "twelve-monkeys-1995": [
    {
      "provider": "bilibili",
      "videoId": "BV1bgNHe5Eoe",
      "cid": 28245557589,
      "title": "[1080P]十二猴子(1995)预告片",
      "durationSec": 143,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 203
    }
  ],
  "source-code-2011": [
    {
      "provider": "bilibili",
      "videoId": "BV1kMv5e4Eqz",
      "cid": 500001629157356,
      "title": "[1080P]源代码(2011)预告片",
      "durationSec": 147,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 401
    },
    {
      "provider": "bilibili",
      "videoId": "BV1vx421U753",
      "cid": 1494710884,
      "title": "2011-源代码-【预告片】",
      "durationSec": 144,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 85
    },
    {
      "provider": "bilibili",
      "videoId": "BV1wx411X7KY",
      "cid": 16001633,
      "title": "《源代码 / Source Code》1080P预告片",
      "durationSec": 206,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4397
    }
  ],
  "inception-2010": [
    {
      "provider": "bilibili",
      "videoId": "BV19j411r7EM",
      "cid": 1223847355,
      "title": "2010年《盗梦空间/Inception》预告片 #震惊世界的杰作",
      "durationSec": 142,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 32416
    },
    {
      "provider": "bilibili",
      "videoId": "BV12Df2YhEnP",
      "cid": 28105443650,
      "title": "重温经典盗梦空间 8K超清预告片来袭",
      "durationSec": 145,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 3932
    },
    {
      "provider": "bilibili",
      "videoId": "BV1zc3C6DEQd",
      "cid": 40390295911,
      "title": "【4K】《盗梦空间》原版预告片",
      "durationSec": 105,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 1175
    }
  ],
  "farewell-my-concubine-1993": [
    {
      "provider": "bilibili",
      "videoId": "BV1nF411Z7Lp",
      "cid": 1230948467,
      "title": "《霸王别姬》30周年4K修复版法国重映预告片",
      "durationSec": 122,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 307595
    },
    {
      "provider": "bilibili",
      "videoId": "BV1e7411f7nV",
      "cid": 164932968,
      "title": "【剪辑作业】《霸王别姬》伪·预告片",
      "durationSec": 77,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2000
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Qt41197gS",
      "cid": 64791460,
      "title": "泪目！《霸王别姬》25 周年数字修复版预告",
      "durationSec": 134,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 14610
    }
  ],
  "crouching-tiger-hidden-dragon-2000": [
    {
      "provider": "bilibili",
      "videoId": "BV1j7411f7in",
      "cid": 164846026,
      "title": "【预告片】李安《卧虎藏龙》",
      "durationSec": 78,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4657
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Lp4y1B7Jt",
      "cid": 271560251,
      "title": "李安《卧虎藏龙》预告片",
      "durationSec": 124,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 3417
    },
    {
      "provider": "bilibili",
      "videoId": "BV1UA411i7QF",
      "cid": 206851185,
      "title": "卧虎藏龙【预告片】你不知道的 东方武侠美",
      "durationSec": 63,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2590
    }
  ],
  "to-live-1994": [
    {
      "provider": "bilibili",
      "videoId": "BV1XJ411B79s",
      "cid": 132807960,
      "title": "经典电影《活着》预告",
      "durationSec": 88,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2875
    },
    {
      "provider": "bilibili",
      "videoId": "BV15k4y1r7ZP",
      "cid": 195074399,
      "title": "韩国丧尸大片《活着》 正式预告片 丧尸危机爆发 刘亚仁朴信惠绝境求生！！",
      "durationSec": 70,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 14287
    }
  ],
  "happy-together-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1VZ4y1g7o1",
      "cid": 264823976,
      "title": "【4K修复版预告】王家卫自编自导，梁朝伟、张国荣、张震主演。经典同志电影《春光乍泄》4K修复版释出预告！",
      "durationSec": 93,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 8522
    },
    {
      "provider": "bilibili",
      "videoId": "BV1od4y1t7rU",
      "cid": 905151176,
      "title": "春光乍泄 台湾预告片1：金马20周年重映版 (中文字幕)",
      "durationSec": 88,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2694
    }
  ],
  "days-of-being-wild-1990": [
    {
      "provider": "bilibili",
      "videoId": "BV1BN411n7m9",
      "cid": 1284206326,
      "title": "《阿飞正传》日本数字版重印预告",
      "durationSec": 165,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1035
    },
    {
      "provider": "bilibili",
      "videoId": "BV1sv4y1b7WJ",
      "cid": 996645208,
      "title": "阿飞正传:4K预告",
      "durationSec": 84,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 271
    }
  ],
  "infernal-affairs-2002": [
    {
      "provider": "bilibili",
      "videoId": "BV1xZ4y137Ss",
      "cid": 269846182,
      "title": "《无间道1》预告片",
      "durationSec": 121,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 5778
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Rf4y1e7Ld",
      "cid": 269845872,
      "title": "《无间道2》预告片",
      "durationSec": 137,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1748
    }
  ],
  "eat-drink-man-woman-1994": [
    {
      "provider": "bilibili",
      "videoId": "BV1Rx41187ov",
      "cid": 18785542,
      "title": "《饮食男女》李安 1994 中影修复版预告 台湾新浪潮电影",
      "durationSec": 83,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 2033
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ii4y1o79Z",
      "cid": 452497484,
      "title": "李安电影《饮食男女》英文预告片 | Eat Drink Man Woman Official Trailer",
      "durationSec": 83,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 541
    }
  ],
  "let-the-bullets-fly-2010": [
    {
      "provider": "bilibili",
      "videoId": "BV1Ypn9eJE81",
      "cid": 25666653151,
      "title": "《让子弹飞》2010「姜文」｜国版蓝光预告",
      "durationSec": 64,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 5773
    },
    {
      "provider": "bilibili",
      "videoId": "BV1CC4y1Q75j",
      "cid": 1370311940,
      "title": "让子弹飞预告（结课作业）",
      "durationSec": 102,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1040
    },
    {
      "provider": "bilibili",
      "videoId": "BV1GTMT6cE5a",
      "cid": 39664291529,
      "title": "让子弹飞预告片",
      "durationSec": 101,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 108
    }
  ],
  "the-mission-1999": [
    {
      "provider": "bilibili",
      "videoId": "BV1At4y1W7wB",
      "cid": 739056105,
      "title": "枪火 终极预告",
      "durationSec": 98,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1098
    },
    {
      "provider": "bilibili",
      "videoId": "BV1WKkoz9E5u",
      "cid": 44269570447,
      "title": "《枪火重生》DLC「月海弦音」上线宣传片",
      "durationSec": 70,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4072
    }
  ],
  "in-the-heat-of-the-sun-1994": [
    {
      "provider": "bilibili",
      "videoId": "BV11K411V7zw",
      "cid": 181182629,
      "title": "《阳光灿烂的日子》预告",
      "durationSec": 93,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4186
    },
    {
      "provider": "bilibili",
      "videoId": "BV1AnCNzjEtY",
      "cid": 44211176506,
      "title": "山区女孩进城上大学~新剧《阳光灿烂的日子》首发预告",
      "durationSec": 60,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 779
    },
    {
      "provider": "bilibili",
      "videoId": "BV1BsJ8zjEwJ",
      "cid": 30058481641,
      "title": "4K修复版《阳光灿烂的日子》日本上映预告",
      "durationSec": 97,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 17159
    }
  ],
  "devils-on-the-doorstep-2000": [
    {
      "provider": "bilibili",
      "videoId": "BV1Qs41167by",
      "cid": 10037038,
      "title": "【预告片】【鬼子来了日版/欧版预告片】.2000",
      "durationSec": 227,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 22440
    }
  ],
  "still-life-2006": [
    {
      "provider": "bilibili",
      "videoId": "BV1r64y1o7PK",
      "cid": 273049935,
      "title": "三峡好人  美版蓝光预告片",
      "durationSec": 82,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1793
    },
    {
      "provider": "bilibili",
      "videoId": "BV1iqLrzAEji",
      "cid": 29649276497,
      "title": "《三峡好人》2006「贾樟柯」｜美版蓝光预告",
      "durationSec": 82,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1018
    }
  ],
  "a-city-of-sadness-1989": [
    {
      "provider": "bilibili",
      "videoId": "BV1hBpx6QEZ1",
      "cid": 42581495504,
      "title": "侯孝贤.悲情城市.A.City.of.Sadness.1989.预告片 | 港版",
      "durationSec": 167,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 64
    }
  ],
  "dust-in-the-wind-1986": [
    {
      "provider": "bilibili",
      "videoId": "BV1Rx41187td",
      "cid": 18785639,
      "title": "《恋恋风尘》侯孝贤 中影修复版预告",
      "durationSec": 160,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 2042
    },
    {
      "provider": "bilibili",
      "videoId": "BV1tNkSz3EbA",
      "cid": 44238570371,
      "title": "桌游《Dust in the Wind》预告片",
      "durationSec": 71,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 129
    }
  ],
  "the-great-buddha-plus-2017": [
    {
      "provider": "bilibili",
      "videoId": "BV1qx41177Qe",
      "cid": 25699563,
      "title": "《大佛普拉斯》预告片",
      "durationSec": 127,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 6249
    }
  ],
  "kekexili-2004": [
    {
      "provider": "bilibili",
      "videoId": "BV1Vv4y137ze",
      "cid": 736773902,
      "title": "可可西里预告片 最终版本",
      "durationSec": 103,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 542
    }
  ],
  "the-bold-the-corrupt-2017": [
    {
      "provider": "bilibili",
      "videoId": "BV1tx411M7VM",
      "cid": 25325708,
      "title": "《血观音》正式预告片",
      "durationSec": 123,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 37418
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Cx411s7Dz",
      "cid": 23716543,
      "title": "【金马影展2017开幕片】《血观音》前导预告片",
      "durationSec": 72,
      "language": "zh",
      "official": false,
      "type": "teaser",
      "resolution": 1080,
      "views": 6590
    },
    {
      "provider": "bilibili",
      "videoId": "BV1mi4y1H7Fc",
      "cid": 1417576474,
      "title": "《血观音》预告片学生作业练习",
      "durationSec": 94,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 174
    }
  ],
  "journey-to-the-west-2021": [
    {
      "provider": "bilibili",
      "videoId": "BV1qc411V7cp",
      "cid": 1074476230,
      "title": "《宇宙探索编辑部》预告片",
      "durationSec": 144,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 8765
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Ev4y1778H",
      "cid": 1053707008,
      "title": "终于来了！年度期待！8.6分国产科幻喜剧《宇宙探索编辑部》新预告，定档04.01愚人节",
      "durationSec": 61,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 688020
    },
    {
      "provider": "bilibili",
      "videoId": "BV1uL411Q7YA",
      "cid": 1073853317,
      "title": "脑洞大开！年度神经大作！8.6分国产科幻喜剧《宇宙探索编辑部》终极预告，《流浪地球2》郭帆监制",
      "durationSec": 144,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 585832
    }
  ],
  "mr-donkey-2016": [
    {
      "provider": "bilibili",
      "videoId": "BV1pW411K7nE",
      "cid": 36125618,
      "title": "驴得水：终极预告",
      "durationSec": 134,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 3396
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ay4y177dq",
      "cid": 304444847,
      "title": "《驴得水》终极预告 欢脱任性上演魔性“反差萌”",
      "durationSec": 78,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 182
    }
  ],
  "the-longest-nite-1998": [
    {
      "provider": "bilibili",
      "videoId": "BV1js411Y73a",
      "cid": 12802717,
      "title": "【惊悚】暗花 1998【预告】",
      "durationSec": 83,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1506
    },
    {
      "provider": "bilibili",
      "videoId": "BV1PK4y1p7zg",
      "cid": 289276748,
      "title": "暗花  法版蓝光片头预告片",
      "durationSec": 267,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 815
    }
  ],
  "the-wedding-banquet-1993": [
    {
      "provider": "bilibili",
      "videoId": "BV1nR4y147vF",
      "cid": 452168107,
      "title": "李安电影《喜宴》英文预告片 | The Wedding Banquet Official Trailer",
      "durationSec": 78,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1173
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Gy4y177xN",
      "cid": 304178927,
      "title": "《喜宴》 修复蓝光发行预告",
      "durationSec": 78,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 172
    }
  ],
  "xiao-wu-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1W7411K7Go",
      "cid": 156882913,
      "title": "小武（DVD修复版预告片）",
      "durationSec": 152,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1142
    }
  ],
  "b-for-busy-2021": [
    {
      "provider": "bilibili",
      "videoId": "BV1QL4y1H7sF",
      "cid": 461807954,
      "title": "【预告片】电影《爱情神话》曝终极预告开启预售 徐峥马伊琍勇敢谈爱",
      "durationSec": 117,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 62270
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Cw7X6YEzg",
      "cid": 38833227265,
      "title": "[1080P]爱情神话(2021)预告片",
      "durationSec": 74,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 95
    }
  ],
  "a-time-to-live-a-time-to-die-1985": [
    {
      "provider": "bilibili",
      "videoId": "BV1rN41197iD",
      "cid": 304178940,
      "title": "《童年往事》 修复版蓝光发行预告",
      "durationSec": 121,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 600
    }
  ],
  "roma-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1Ly4y1a74J",
      "cid": 303730747,
      "title": "《罗马》正式预告片",
      "durationSec": 114,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1277
    },
    {
      "provider": "bilibili",
      "videoId": "BV1CF4m1K7fk",
      "cid": 1499507092,
      "title": "2018-罗马-【预告片】",
      "durationSec": 124,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 47
    },
    {
      "provider": "bilibili",
      "videoId": "BV1A4411h7ve",
      "cid": 88385666,
      "title": "《英白拉多：罗马》正式发售预告片",
      "durationSec": 102,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1138
    }
  ],
  "amores-perros-2000": [
    {
      "provider": "bilibili",
      "videoId": "BV1gfBvB5ExM",
      "cid": 34999569913,
      "title": "[1080P]爱情是狗娘(2000)预告片2",
      "durationSec": 130,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 43
    },
    {
      "provider": "bilibili",
      "videoId": "BV1AKjq6QEZY",
      "cid": 39233650700,
      "title": "《AMORES PERROS》TRAILERS  《爱情是狗娘》预告片集 2000",
      "durationSec": 198,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 105
    }
  ],
  "pans-labyrinth-2006": [
    {
      "provider": "bilibili",
      "videoId": "BV1p8REYqEeM",
      "cid": 28806152780,
      "title": "【预告片考古】《Pan's Labyrinth》（潘神的迷宫）中文字幕预告片",
      "durationSec": 154,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 315
    },
    {
      "provider": "bilibili",
      "videoId": "BV1KE411N7Jr",
      "cid": 166721538,
      "title": "《潘神的迷宫》重映版预告",
      "durationSec": 147,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 6561
    }
  ],
  "central-station-1998": [
    {
      "provider": "bilibili",
      "videoId": "BV19X4y1G77B",
      "cid": 304010953,
      "title": "《中央车站》预告片",
      "durationSec": 98,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 174
    }
  ],
  "embrace-of-the-serpent-2015": [
    {
      "provider": "bilibili",
      "videoId": "BV1oK4y1S7nm",
      "cid": 304525402,
      "title": "《蛇之拥抱》中文预告片 野生密林文明销声匿迹",
      "durationSec": 158,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 218
    }
  ],
  "cold-war-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1sz4y1m7eD",
      "cid": 303877301,
      "title": "戛纳获奖影片《冷战》首曝预告！它讲述了一个小确丧的悲伤故事",
      "durationSec": 115,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 152
    },
    {
      "provider": "bilibili",
      "videoId": "BV19K4y1Y79K",
      "cid": 227320944,
      "title": "【中文字幕】历史疑云—《使命召唤®：黑色行动冷战》正式预告片",
      "durationSec": 166,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 50544
    },
    {
      "provider": "bilibili",
      "videoId": "BV1UN14zXEPd",
      "cid": 43965548683,
      "title": "黑白电影《故土》曝港版定档预告：又名《冷战离歌》",
      "durationSec": 128,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 243
    }
  ],
  "three-colours-blue-1993": [
    {
      "provider": "bilibili",
      "videoId": "BV1mb4y1t7yG",
      "cid": 441567366,
      "title": "基耶《蓝白红三部曲之蓝》预告片",
      "durationSec": 102,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 376
    }
  ],
  "three-colours-red-1994": [
    {
      "provider": "bilibili",
      "videoId": "BV1XL4y1v7nQ",
      "cid": 441567966,
      "title": "基耶《蓝白红三部曲之红》预告片",
      "durationSec": 104,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 387
    }
  ],
  "4-months-3-weeks-2-days-2007": [
    {
      "provider": "bilibili",
      "videoId": "BV12h411k7qY",
      "cid": 304340121,
      "title": "《四月三周两天》 预告片1",
      "durationSec": 105,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 78
    },
    {
      "provider": "bilibili",
      "videoId": "BV1F4411H7Gg",
      "cid": 95311716,
      "title": "四月三周两天 (AKA: 堕胎日记) 预告 4 luni, 3 săptămâni și 2 zile (2007) Trailer",
      "durationSec": 111,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 210
    }
  ],
  "ida-2013": [
    {
      "provider": "bilibili",
      "videoId": "BV1Us411S7dW",
      "cid": 3351281,
      "title": "修女艾达（2013）预告片",
      "durationSec": 115,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2588
    }
  ],
  "come-and-see-1985": [
    {
      "provider": "bilibili",
      "videoId": "BV1Cy4y1a78H",
      "cid": 306601782,
      "title": "《自己去看》预告片",
      "durationSec": 166,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 3786
    }
  ],
  "son-of-saul-2015": [
    {
      "provider": "bilibili",
      "videoId": "BV1vs411d7rk",
      "cid": 5127100,
      "title": "索尔之子 Saul fia (2015) - Trailer",
      "durationSec": 110,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 11637
    }
  ],
  "taste-of-cherry-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1j3bozVEsX",
      "cid": 31218141521,
      "title": "《樱桃的滋味》1997「阿巴斯」｜CC蓝光预告",
      "durationSec": 67,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 283
    },
    {
      "provider": "bilibili",
      "videoId": "BV1fb4y1R7wv",
      "cid": 304327754,
      "title": "《樱桃的滋味》 预告片",
      "durationSec": 74,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 832
    }
  ],
  "children-of-heaven-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV11a411D7gT",
      "cid": 766782189,
      "title": "《小鞋子》·预告片",
      "durationSec": 148,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 597
    }
  ],
  "capernaum-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1k4411b7JM",
      "cid": 88855653,
      "title": "《何以为家》中文预告片 2019年04月29日上映",
      "durationSec": 117,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 6348
    },
    {
      "provider": "bilibili",
      "videoId": "BV1TT4y1o7FB",
      "cid": 423759602,
      "title": "2019超清宽幅英字预告《何以为家/Capernaum》",
      "durationSec": 213,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 270
    },
    {
      "provider": "bilibili",
      "videoId": "BV12F411M7g9",
      "cid": 584796134,
      "title": "“笑一笑，这是给身份证拍的，不是死亡证。”【何以为家】【预告片剪辑】",
      "durationSec": 44,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 512
    }
  ],
  "perfect-blue-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1UpHazVEgS",
      "cid": 32305777655,
      "title": "羡慕了！！今敏《未麻的部屋》发布4K修复版预告",
      "durationSec": 157,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 14982
    },
    {
      "provider": "bilibili",
      "videoId": "BV1cs411Y7vi",
      "cid": 12774086,
      "title": "【惊悚】未麻的部屋 1997【预告】",
      "durationSec": 108,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 19277
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ik4y1z7GZ",
      "cid": 202918989,
      "title": "【中字】《未麻的部屋》修复版预告，动画大师今敏经典作品",
      "durationSec": 62,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 17386
    }
  ],
  "millennium-actress-2001": [
    {
      "provider": "bilibili",
      "videoId": "BV1ji4y1w7R7",
      "cid": 271429700,
      "title": "今敏《千年女优》中字预告片",
      "durationSec": 111,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1428
    },
    {
      "provider": "bilibili",
      "videoId": "BV1S4411A7Ca",
      "cid": 187240582,
      "title": "高清合集预告《千年女优》",
      "durationSec": 265,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1635
    }
  ],
  "princess-mononoke-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1MEGmzfErS",
      "cid": 29694298173,
      "title": "宫崎骏封神之作！8.9分动画《幽灵公主》内地终极预告，久石让史诗级配乐！",
      "durationSec": 93,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 157349
    }
  ],
  "seven-samurai-1954": [
    {
      "provider": "bilibili",
      "videoId": "BV1TM411b79N",
      "cid": 961418729,
      "title": "黑泽明导演作品《七武士》（1954）预告片",
      "durationSec": 239,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 3060
    },
    {
      "provider": "bilibili",
      "videoId": "BV1prv9eMENt",
      "cid": 500001637309453,
      "title": "《七武士》纪念上映70周年4K重映预告",
      "durationSec": 101,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 1687
    }
  ],
  "tokyo-story-1953": [
    {
      "provider": "bilibili",
      "videoId": "BV15x411r7fs",
      "cid": 19435813,
      "title": "《东京物语（1953）》预告片",
      "durationSec": 261,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2497
    }
  ],
  "love-letter-1995": [
    {
      "provider": "bilibili",
      "videoId": "BV15i59zbEgt",
      "cid": 29555756069,
      "title": "8.9分影史经典！岩井俊二《情书》30周年预告，内地05.20重映",
      "durationSec": 119,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 183604
    },
    {
      "provider": "bilibili",
      "videoId": "BV1GV411j7eu",
      "cid": 341207530,
      "title": "《情书》终极预告片：岩井俊二自编自导的的日本纯爱电影，中山美穗、丰川悦司、柏原崇等主演的电影。2021年5月20日中国内地重映。",
      "durationSec": 109,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 9054
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Utk8z9EqT",
      "cid": 44180967203,
      "title": "《情书》1995「中山美穗」｜日版蓝光预告",
      "durationSec": 118,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 306
    }
  ],
  "still-walking-2008": [
    {
      "provider": "bilibili",
      "videoId": "BV15DVyzPEVm",
      "cid": 29812785809,
      "title": "《步履不停》2008「是枝裕和」｜CC蓝光预告",
      "durationSec": 113,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 523
    },
    {
      "provider": "bilibili",
      "videoId": "BV1fi4y137ht",
      "cid": 219179535,
      "title": "步履不停 预告片 歩いても 歩いても (AKA: Still Walking) (2008) Theatrical Trailer",
      "durationSec": 121,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1095
    }
  ],
  "cinema-paradiso-1988": [
    {
      "provider": "bilibili",
      "videoId": "BV1ps41147WS",
      "cid": 10847919,
      "title": "【预告片】天堂电影院25周年纪念版",
      "durationSec": 98,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1175
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Mg4y1v748",
      "cid": 203945876,
      "title": "【4K】1988年朱塞佩·托纳多雷电影《天堂电影院》4K UHD蓝光预告片",
      "durationSec": 92,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 2882
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Gy4y1u7YR",
      "cid": 347193649,
      "title": "《天堂电影院》“致敬热爱”版预告 端午观影首选之作开启预售",
      "durationSec": 110,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1031
    }
  ],
  "life-is-beautiful-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1RJ411576b",
      "cid": 140415077,
      "title": "【预告片】《美丽人生》1月3日中国大陆上映",
      "durationSec": 233,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1717
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ZJ411G7CB",
      "cid": 141599818,
      "title": "电影【美丽人生】预告片，向经典致敬",
      "durationSec": 136,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1746
    }
  ],
  "the-400-blows-1959": [
    {
      "provider": "bilibili",
      "videoId": "BV1Vf4y147e1",
      "cid": 304257455,
      "title": "《四百击》 预告片3",
      "durationSec": 165,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 41
    },
    {
      "provider": "bilibili",
      "videoId": "BV1GVs7esET5",
      "cid": 500001662958583,
      "title": "[预告片] 四百击 400 Blows",
      "durationSec": 47,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 26
    }
  ],
  "amelie-2001": [
    {
      "provider": "bilibili",
      "videoId": "BV1q4411J7yA",
      "cid": 92143819,
      "title": "《天使爱美丽》预告片",
      "durationSec": 94,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2692
    },
    {
      "provider": "bilibili",
      "videoId": "BV1m7411v7FU",
      "cid": 144206616,
      "title": "《天使爱美丽》预告片",
      "durationSec": 91,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 970
    },
    {
      "provider": "bilibili",
      "videoId": "BV14J41167QV",
      "cid": 136058870,
      "title": "天使爱美丽预告片",
      "durationSec": 177,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 573
    }
  ],
  "before-sunrise-1995": [
    {
      "provider": "bilibili",
      "videoId": "BV1f741167Cs",
      "cid": 145849434,
      "title": "【预告片】爱在黎明破晓前 Before Sunrise (1995)",
      "durationSec": 100,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 964
    },
    {
      "provider": "bilibili",
      "videoId": "BV1nyGkziEkD",
      "cid": 29674375667,
      "title": "《爱在黎明破晓前》1995「爱情经典」｜CC蓝光预告",
      "durationSec": 93,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 405
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Tz4y1m7nm",
      "cid": 302948292,
      "title": "《爱在黎明破晓前》中文预告 唯美邂逅一世相知",
      "durationSec": 98,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 653
    }
  ],
  "another-round-2020": [
    {
      "provider": "bilibili",
      "videoId": "BV1sv411k7pM",
      "cid": 244132425,
      "title": "【Mads Mikkelsen】中字|《酒精计划》官方预告",
      "durationSec": 139,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 13140
    },
    {
      "provider": "bilibili",
      "videoId": "BV16u4m1g7wz",
      "cid": 1472374434,
      "title": "【放送文化】CCTV-6 电影频道 佳片有约 酒精计划 为何不播预告",
      "durationSec": 126,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 704
    }
  ],
  "the-sixth-sense-1999": [
    {
      "provider": "bilibili",
      "videoId": "BV1E4411c7Kh",
      "cid": 101189250,
      "title": "【预告片】 — 灵异第六感预告剪辑",
      "durationSec": 86,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1333
    },
    {
      "provider": "bilibili",
      "videoId": "BV1vM411Z7UL",
      "cid": 1338515118,
      "title": "【灵异第六感】预告 原来小孩能见鬼是真的！",
      "durationSec": 123,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 92676
    }
  ],
  "interstellar-2014": [
    {
      "provider": "bilibili",
      "videoId": "BV1ME411N7G6",
      "cid": 166792992,
      "title": "【4K】重映8月2日《星际穿越》IMAX宣传片",
      "durationSec": 142,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 431434
    },
    {
      "provider": "bilibili",
      "videoId": "BV1pV4y1h7ZM",
      "cid": 1192121849,
      "title": "【INTERSTELLAR】重温星际穿越全球首支预告",
      "durationSec": 113,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 51860
    },
    {
      "provider": "bilibili",
      "videoId": "BV1PV411Y7gX",
      "cid": 258789322,
      "title": "2014年马修·麦康纳主演《星际穿越》原版预告片~",
      "durationSec": 146,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 6865
    }
  ],
  "anora-2024": [
    {
      "provider": "bilibili",
      "videoId": "BV1hyyAY1Eqn",
      "cid": 26326663359,
      "title": "阿诺拉 ANORA 电影预告片(2024)",
      "durationSec": 120,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 521
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Yf421z7dP",
      "cid": 1617348775,
      "title": "2024戛纳最佳影片《阿诺拉》预告，钢管舞女郎与寡头之子私奔！",
      "durationSec": 145,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 396433
    }
  ],
  "fanny-and-alexander-1982": [
    {
      "provider": "bilibili",
      "videoId": "BV1ZY411o7QP",
      "cid": 899126967,
      "title": "上映40周年，“芬妮与亚历山大”将于今年圣诞重回影院！新官方预告片发布",
      "durationSec": 99,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 675
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Cx411R78u",
      "cid": 100195134,
      "title": "【预告】《芬妮与亚历山大》(Fanny and Alexander)",
      "durationSec": 165,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 639
    }
  ],
  "oceans-2009": [
    {
      "provider": "bilibili",
      "videoId": "BV1nz421D7di",
      "cid": 1526252598,
      "title": "2009-海洋-【预告片】",
      "durationSec": 152,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 69
    }
  ],
  "moon-2009": [
    {
      "provider": "bilibili",
      "videoId": "BV1sCxnesE8k",
      "cid": 26022513459,
      "title": "《月球》2009「经典科幻」｜美版蓝光预告",
      "durationSec": 114,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 208
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Gx411H7fq",
      "cid": 21846679,
      "title": "【预告片】月球 Moon  (2009)",
      "durationSec": 126,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1086
    }
  ],
  "mirror-1975": [
    {
      "provider": "bilibili",
      "videoId": "BV18b4y197vf",
      "cid": 311658378,
      "title": "【预告】安德烈·塔可夫斯基 - 镜子 The Mirror 4K修复版",
      "durationSec": 126,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 4036
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Lt4y167b7",
      "cid": 286635743,
      "title": "【预告】安德烈·塔可夫斯基《镜子》4K修复",
      "durationSec": 126,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 1324
    }
  ],
  "the-last-dance-2024": [
    {
      "provider": "bilibili",
      "videoId": "BV1HPmpYxEUF",
      "cid": 26718965103,
      "title": "破地獄｜The Last Dance｜Official Trailer ｜正式預告片",
      "durationSec": 115,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 175
    },
    {
      "provider": "bilibili",
      "videoId": "BV1UGzBYdEP9",
      "cid": 27087145111,
      "title": "黄子华×许冠文！8.7分年度最佳港片《破·地狱》内地预告，定档12.14",
      "durationSec": 113,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 270296
    }
  ],
  "exhuma-2024": [
    {
      "provider": "bilibili",
      "videoId": "BV1jJ4m1H7z7",
      "cid": 1515248432,
      "title": "比\"哭声\"更惊悚！韩国现象级恐怖《破墓》正式预告，年度票房冠军破千万人次",
      "durationSec": 114,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 170477
    }
  ],
  "ne-zha-2-2025": [
    {
      "provider": "bilibili",
      "videoId": "BV1ULFPeEEBh",
      "cid": 28084801320,
      "title": "电影《哪吒之魔童闹海》第二支预告！哪吒觉醒冲破束缚！",
      "durationSec": 101,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 4437271
    },
    {
      "provider": "bilibili",
      "videoId": "BV1ihrUY3EWF",
      "cid": 27740012795,
      "title": "《哪吒之魔童闹海》首支预告公开！大年初一正式上映。",
      "durationSec": 91,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 874671
    }
  ],
  "twenty-two-2015": [
    {
      "provider": "bilibili",
      "videoId": "BV1Cx411p7WB",
      "cid": 21500787,
      "title": "【预告/二十二】从“三十二”到“二十二”再到“九”，你还要再等多久？",
      "durationSec": 122,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 94665
    }
  ],
  "on-body-and-soul-2017": [
    {
      "provider": "bilibili",
      "videoId": "BV1Vx41177bX",
      "cid": 26419693,
      "title": "【香港预告片】2017金熊奖《肉与灵》(On Body and Soul)",
      "durationSec": 126,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 937
    }
  ],
  "the-great-beauty-2013": [
    {
      "provider": "bilibili",
      "videoId": "BV1BK4y1S7rL",
      "cid": 302940698,
      "title": "《绝美之城》中文预告 夜店舞池老者尽享时尚狂欢",
      "durationSec": 129,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 402
    }
  ],
  "fjord-2026": [
    {
      "provider": "bilibili",
      "videoId": "BV1sB4k6hEkS",
      "cid": 41386115774,
      "title": "《FJORD》TRAILER  《峡湾》预告片 2026",
      "durationSec": 125,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 154
    },
    {
      "provider": "youtube",
      "videoId": "5jQ41QMN3Sk",
      "title": "Fjord - Official Trailer #1 (2026)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "like-a-rolling-stone-2024": [
    {
      "provider": "bilibili",
      "videoId": "BV1gqpLeVE5F",
      "cid": 25795101832,
      "title": "【预告片】电影《出走的决心》曝终极预告 我要按照我的想法活！",
      "durationSec": 110,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    },
    {
      "provider": "bilibili",
      "videoId": "BV12ApLeiE7p",
      "cid": 25795495698,
      "title": "咏梅新片演出女性自我救赎 电影《出走的决心》发布终极预告",
      "durationSec": 110,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "faces-places-2017": [
    {
      "provider": "youtube",
      "videoId": "KKbjnLpxv70",
      "title": "Faces Places - Official Trailer (Madman Films)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-act-of-killing-2012": [
    {
      "provider": "youtube",
      "videoId": "uxggN_9EPqc",
      "title": "The Act of Killing - Official Preview (Drafthouse Films)",
      "language": "en",
      "official": true,
      "type": "trailer",
      "resolution": 1080
    }
  ],
  "the-salt-of-the-earth-2014": [
    {
      "provider": "youtube",
      "videoId": "jgd3ZDtx8lg",
      "title": "The Salt of the Earth - Official Trailer (Rotten Tomatoes Indie)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "my-octopus-teacher-2020": [
    {
      "provider": "youtube",
      "videoId": "3s0LTDhqe5A",
      "title": "My Octopus Teacher | Official Trailer | Netflix",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "citizenfour-2014": [
    {
      "provider": "youtube",
      "videoId": "AwYpXAl17ZQ",
      "title": "CITIZENFOUR - Official Trailer",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "amy-2015": [
    {
      "provider": "youtube",
      "videoId": "_2yCIwmNuLE",
      "title": "Amy | Official Trailer HD | A24",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-gleaners-and-i-2000": [
    {
      "provider": "youtube",
      "videoId": "Jn8nHJTb_LY",
      "title": "The Gleaners and I (Les Glaneurs et la Glaneuse) - Trailer",
      "language": "fr",
      "official": true,
      "type": "trailer",
      "resolution": 720
    }
  ],
  "american-factory-2019": [
    {
      "provider": "youtube",
      "videoId": "m36QeKOJ2Fc",
      "title": "American Factory | Official Trailer | Netflix",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "flee-2021": [
    {
      "provider": "youtube",
      "videoId": "WzUVeuX1u04",
      "title": "FLEE - Official Trailer (NEON)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "samsara-2011": [
    {
      "provider": "youtube",
      "videoId": "I8OyAql5HXU",
      "title": "SAMSARA - Official Trailer",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "blade-runner-2049-2017": [
    {
      "provider": "youtube",
      "videoId": "gCcx85zbxz4",
      "title": "BLADE RUNNER 2049 - Official Trailer (Warner Bros.)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "her-2013": [
    {
      "provider": "youtube",
      "videoId": "ne6p6MfLBxc",
      "title": "Her - Official Trailer 2 [HD] (Warner Bros.)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "ghost-in-the-shell-1995": [
    {
      "provider": "youtube",
      "videoId": "giHV_hwV3CM",
      "title": "Ghost in the Shell (1995) - Manga Entertainment Official Trailer [HD]",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "memento-2000": [
    {
      "provider": "youtube",
      "videoId": "0vS0E9bBSL0",
      "title": "Memento (2000) - Official Theatrical Trailer",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "rashomon-1950": [
    {
      "provider": "youtube",
      "videoId": "Zqoyl2p8_lw",
      "title": "Rashômon (1950) ORIGINAL TRAILER [HD 1080p]",
      "language": "ja",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-yellow-sea-2010": [
    {
      "provider": "youtube",
      "videoId": "QRY2mvwv1UA",
      "title": "The Yellow Sea (2010) | Official Trailer",
      "language": "ko",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "vertigo-1958": [
    {
      "provider": "youtube",
      "videoId": "Z5jvQwwHQNY",
      "title": "Vertigo Official Trailer #1 - (1958) HD",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "rear-window-1954": [
    {
      "provider": "youtube",
      "videoId": "Ob_Sq__g01E",
      "title": "Rear Window Official Trailer #1 - (1954) HD",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "blind-shaft-2003": [
    {
      "provider": "youtube",
      "videoId": "a4LmmUEgaAU",
      "title": "Blind Shaft (盲井) - Official International Trailer",
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 720
    }
  ],
  "wild-tales-2014": [
    {
      "provider": "youtube",
      "videoId": "QUnXv6R2HI8",
      "title": "Wild Tales (Relatos salvajes, 2014) - Official Trailer",
      "language": "es",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "bacurau-2019": [
    {
      "provider": "youtube",
      "videoId": "E-n5SjirzVc",
      "title": "Bacurau (2019) - Official Trailer",
      "language": "pt",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "leviathan-2014": [
    {
      "provider": "youtube",
      "videoId": "2oo7H25kirk",
      "title": "LEVIATHAN (2014) - Official HD Trailer (Palace Films)",
      "language": "ru",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "underground-1995": [
    {
      "provider": "youtube",
      "videoId": "iKdl5r7_ZPc",
      "title": "Underground (1995) - Emir Kusturica Trailer",
      "language": "sr",
      "official": true,
      "type": "trailer",
      "resolution": 720
    }
  ],
  "poetry-2010": [
    {
      "provider": "youtube",
      "videoId": "akNtMyw1bNI",
      "title": "Poetry (2010) - Theatrical Trailer (Kino International)",
      "language": "ko",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "oasis-2002": [
    {
      "provider": "youtube",
      "videoId": "QzGMhla2-G0",
      "title": "Oasis (2002) | Official Trailer | Film Movement",
      "language": "ko",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-brutalist-2024": [
    {
      "provider": "youtube",
      "videoId": "6d7yU379Ur0",
      "title": "The Brutalist | Official Teaser HD | A24",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "dune-part-two-2024": [
    {
      "provider": "youtube",
      "videoId": "Way9Dexny3w",
      "title": "Dune: Part Two | Official Trailer (Warner Bros.)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 2160
    }
  ],
  "flow-2024": [
    {
      "provider": "youtube",
      "videoId": "ZgZccxuj2RY",
      "title": "FLOW - Official US Trailer (Janus Films)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "im-still-here-2024": [
    {
      "provider": "youtube",
      "videoId": "gDunV808Yf4",
      "title": "I'M STILL HERE | Official Trailer (Sony Pictures Classics)",
      "language": "pt",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-substance-2024": [
    {
      "provider": "youtube",
      "videoId": "LNlrGhBpYjc",
      "title": "THE SUBSTANCE | Official Trailer | MUBI",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-seed-of-the-sacred-fig-2024": [
    {
      "provider": "youtube",
      "videoId": "nbKLGsf1Syg",
      "title": "THE SEED OF THE SACRED FIG - Official Trailer (NEON)",
      "language": "fa",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "her-story-2024": [
    {
      "provider": "youtube",
      "videoId": "OKXNGLR6SPM",
      "title": "《好东西》Her Story Official Trailer",
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "look-back-2024": [
    {
      "provider": "youtube",
      "videoId": "wkRR2VUsWfU",
      "title": "Look Back - Official Trailer | Prime Video",
      "language": "ja",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "it-was-just-an-accident-2025": [
    {
      "provider": "youtube",
      "videoId": "Rrbdnqs-5mI",
      "title": "It Was Just an Accident - Official Trailer #1 (2025)",
      "language": "fa",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "sentimental-value-2025": [
    {
      "provider": "youtube",
      "videoId": "lKbcKQN5Yrw",
      "title": "SENTIMENTAL VALUE - Official Trailer (NEON)",
      "language": "no",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "father-mother-sister-brother-2025": [
    {
      "provider": "youtube",
      "videoId": "PA07EmbZ0b0",
      "title": "FATHER MOTHER SISTER BROTHER | Official Trailer | MUBI",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "one-battle-after-another-2025": [
    {
      "provider": "youtube",
      "videoId": "Uye8x9ilHAY",
      "title": "One Battle After Another | Official Trailer (Warner Bros.)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 2160
    }
  ],
  "sinners-2025": [
    {
      "provider": "youtube",
      "videoId": "bKGxHflevuk",
      "title": "Sinners | Official Trailer (Warner Bros.)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 2160
    }
  ],
  "hamnet-2025": [
    {
      "provider": "youtube",
      "videoId": "Ch6NN-JeVzI",
      "title": "【哈姆奈特】官方首支中字預告（環球影片）",
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "marty-supreme-2025": [
    {
      "provider": "youtube",
      "videoId": "PI6-qKhzTt8",
      "title": "Marty Supreme | Official Teaser HD | A24",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "no-other-choice-2025": [
    {
      "provider": "youtube",
      "videoId": "-jz6J37yvyE",
      "title": "NO OTHER CHOICE - Official Trailer (2025)",
      "language": "ko",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "dead-to-rights-2025": [
    {
      "provider": "youtube",
      "videoId": "7ybRwRaANZc",
      "title": "【《南京照相館》正式預告】（英皇電影官方）",
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "minotaure-2026": [
    {
      "provider": "youtube",
      "videoId": "cawNC3B24aI",
      "title": "Minotaur (2026) | Official Trailer | MUBI",
      "language": "ru",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "woman-unknown-2026": [
    {
      "provider": "youtube",
      "videoId": "Ohfz6Zs7Y_k",
      "title": "KVINDE UKENDT (Woman Unknown) | Official Teaser (Nordisk Film)",
      "language": "da",
      "official": true,
      "type": "teaser",
      "resolution": 1080
    }
  ],
  "possible-love-2026": [
    {
      "provider": "youtube",
      "videoId": "zd3qXH9qN70",
      "title": "Possible Love | Official Trailer | Netflix",
      "language": "ko",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-odyssey-2026": [
    {
      "provider": "youtube",
      "videoId": "Mzw2ttJD2qQ",
      "title": "The Odyssey | Official Trailer (Universal Pictures)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 2160
    }
  ],
  "project-hail-mary-2026": [
    {
      "provider": "youtube",
      "videoId": "m08TxIsFTRI",
      "title": "Project Hail Mary - Official Trailer (Amazon MGM Studios)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 2160
    }
  ],
  "the-day-after-tomorrow-2004": [
    {
      "provider": "bilibili",
      "videoId": "BV1DJ411P7yL",
      "cid": 117058364,
      "title": "《后天》(2004)预告片#1 | movie eclips Classic Trailer",
      "durationSec": 103,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1092
    },
    {
      "provider": "bilibili",
      "videoId": "BV1YU4y1p7MX",
      "cid": 309974571,
      "title": "经典灾难电影_后天预告片",
      "durationSec": 87,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 6070
    }
  ],
  "2012-2009": [
    {
      "provider": "bilibili",
      "videoId": "BV1mNs8eEECG",
      "cid": 25977553361,
      "title": "《2012》2009「灾难经典」｜美版蓝光预告",
      "durationSec": 59,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 523
    }
  ],
  "train-to-busan-2016": [
    {
      "provider": "bilibili",
      "videoId": "BV1Vk4y1z7a1",
      "cid": 200401593,
      "title": "【中字】《釜山行》加长版发布预告，上映版本或将含续集彩蛋",
      "durationSec": 97,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 23107
    },
    {
      "provider": "youtube",
      "videoId": "pyWuHv2-Abk",
      "title": "Train to Busan Official Trailer #1 (2016) HD",
      "language": "ko",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-wandering-earth-2-2023": [
    {
      "provider": "bilibili",
      "videoId": "BV1UY4y1Z7KD",
      "cid": 972181122,
      "title": "【流浪地球2 | 终极预告】危难当前，相信鲜花终将挂满枝头！",
      "durationSec": 189,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 1791852
    }
  ],
  "titanic-1997": [
    {
      "provider": "bilibili",
      "videoId": "BV1bc411j7y8",
      "cid": 1094236300,
      "title": "《泰坦尼克号》25周年纪念重映版 终极预告片",
      "durationSec": 162,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 65955
    },
    {
      "provider": "bilibili",
      "videoId": "BV1wC4y1e74h",
      "cid": 1403054861,
      "title": "2012-泰坦尼克号3D版-【预告片】",
      "durationSec": 131,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 677
    }
  ],
  "the-impossible-2012": [
    {
      "provider": "bilibili",
      "videoId": "BV1t3DhYeEAv",
      "cid": 26627409357,
      "title": "[1080P]海啸奇迹(2012)预告片",
      "durationSec": 153,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 168
    }
  ],
  "the-butterfly-effect-2004": [
    {
      "provider": "bilibili",
      "videoId": "BV1pJ6JYAExN",
      "cid": 27625917547,
      "title": "[1080P]蝴蝶效应(2004)预告片",
      "durationSec": 143,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 335
    },
    {
      "provider": "bilibili",
      "videoId": "BV1jW411f7CM",
      "cid": 53714397,
      "title": "蝴蝶效应 The Butterfly Effect (2004) 预告片",
      "durationSec": 209,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2195
    }
  ],
  "a-chinese-odyssey-part-two-1995": [
    {
      "provider": "bilibili",
      "videoId": "BV1xx411k71k",
      "cid": 15506943,
      "title": "《大话西游之大圣娶亲》加长重映版先导预告片，4月14，一生所爱",
      "durationSec": 129,
      "language": "zh",
      "official": false,
      "type": "teaser",
      "resolution": 1080,
      "views": 6015
    },
    {
      "provider": "bilibili",
      "videoId": "BV1os411B7Mx",
      "cid": 6778466,
      "title": "大话西游之月光宝盒 - 预告片",
      "durationSec": 101,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 2045
    }
  ],
  "ready-player-one-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1DW411h7MA",
      "cid": 28074762,
      "title": "斯皮尔伯格最新力作《头号玩家》官方预告，高达、金刚、街霸、猎空...大杂烩！@柚子木字幕组",
      "durationSec": 145,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 172790
    },
    {
      "provider": "bilibili",
      "videoId": "BV1iW411p7Au",
      "cid": 34112662,
      "title": "头号玩家(“决战未来”预告)",
      "durationSec": 90,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 344
    },
    {
      "provider": "youtube",
      "videoId": "dtwpjnuaVTE",
      "title": "Ready Player One - SDCC Teaser [HD]",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "real-steel-2011": [
    {
      "provider": "bilibili",
      "videoId": "BV1Yx411Q744",
      "cid": 15898797,
      "title": "《铁甲钢拳 / Real Steel》1080P预告片",
      "durationSec": 242,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 5559
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Cx411c7zu",
      "cid": 152999,
      "title": "《铁甲钢拳》中文预告片",
      "durationSec": 137,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 7259
    }
  ],
  "pacific-rim-2013": [
    {
      "provider": "bilibili",
      "videoId": "BV11G4y1y7tZ",
      "cid": 957649987,
      "title": "定档暑期！2013科幻大作《环太平洋》正式预告",
      "durationSec": 154,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 496103
    },
    {
      "provider": "bilibili",
      "videoId": "BV146ZWBxEaz",
      "cid": 36077111460,
      "title": "《环太平洋3：先驱终章》预告",
      "durationSec": 119,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 54437
    }
  ],
  "the-secret-life-of-walter-mitty-2013": [
    {
      "provider": "bilibili",
      "videoId": "BV1rz421y73E",
      "cid": 1499872852,
      "title": "2013-白日梦想家-【预告片】",
      "durationSec": 122,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1177
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Rz4y127k4",
      "cid": 302945963,
      "title": "《白日梦想家》中文预告片 斯蒂勒环球冒险斗鲨鱼",
      "durationSec": 170,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 672
    }
  ],
  "the-greatest-showman-2017": [
    {
      "provider": "bilibili",
      "videoId": "BV1KK4y1D722",
      "cid": 303973588,
      "title": "《马戏之王》定档预告",
      "durationSec": 139,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 74
    },
    {
      "provider": "bilibili",
      "videoId": "BV1CU4y1R7Uw",
      "cid": 746956221,
      "title": "【4K】马戏之王预告片1",
      "durationSec": 140,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 2160,
      "views": 1651
    }
  ],
  "constantine-2005": [
    {
      "provider": "youtube",
      "videoId": "DEa508Xmmio",
      "title": "Constantine (2005) Official Trailer # 1 - Keanu Reeves Movie HD",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "rush-2013": [
    {
      "provider": "bilibili",
      "videoId": "BV1d2421P7JA",
      "cid": 1479556118,
      "title": "2013-极速风流-【预告片】",
      "durationSec": 149,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 216
    }
  ],
  "edge-of-tomorrow-2014": [
    {
      "provider": "bilibili",
      "videoId": "BV1db4y1R7Q4",
      "cid": 302770692,
      "title": "《明日边缘》中文预告片 阿汤哥、艾米莉携手作战",
      "durationSec": 123,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1610
    },
    {
      "provider": "bilibili",
      "videoId": "BV1neHtzJEzv",
      "cid": 32785631477,
      "title": "【明日边缘2生死轮回】最新预告片预测，震撼来袭",
      "durationSec": 99,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 32731
    }
  ],
  "mad-max-fury-road-2015": [
    {
      "provider": "bilibili",
      "videoId": "BV1X3411i7YM",
      "cid": 404684357,
      "title": "《疯狂的麦克斯4：狂暴之路》 终极版预告片",
      "durationSec": 155,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 720
    },
    {
      "provider": "bilibili",
      "videoId": "BV1Kx411N7iu",
      "cid": 2760500,
      "title": "燃值爆表《疯狂的麦克斯：狂暴之路》预告",
      "durationSec": 149,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 37499
    },
    {
      "provider": "youtube",
      "videoId": "hEJnMQG9ev8",
      "title": "Mad Max: Fury Road - Official Main Trailer [HD]",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "the-martian-2015": [
    {
      "provider": "bilibili",
      "videoId": "BV1bs411U7VH",
      "cid": 3794799,
      "title": "马特达蒙新科幻片《火星救援》超清预告片字幕版 @柚子木字幕组",
      "durationSec": 198,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 44434
    },
    {
      "provider": "bilibili",
      "videoId": "BV1nuPteLEcU",
      "cid": 28559934960,
      "title": "火星救援 预告片",
      "durationSec": 168,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 155
    }
  ],
  "green-book-2018": [
    {
      "provider": "bilibili",
      "videoId": "BV1qb411m7Qi",
      "cid": 75888955,
      "title": "【1080P中字】绿皮书高清预告片",
      "durationSec": 156,
      "language": "zh",
      "official": true,
      "type": "official",
      "resolution": 1080,
      "views": 41937
    },
    {
      "provider": "bilibili",
      "videoId": "BV1DN411U7xh",
      "cid": 1181629820,
      "title": "预告片 ～《绿皮书》",
      "durationSec": 109,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 360
    }
  ],
  "the-intouchables-2011": [
    {
      "provider": "bilibili",
      "videoId": "BV1wx411X7aD",
      "cid": 16000808,
      "title": "《无法触碰/触不可及 / The Intouchables》1080P预告片",
      "durationSec": 138,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 10620
    },
    {
      "provider": "bilibili",
      "videoId": "BV1jW411X7TK",
      "cid": 52436335,
      "title": "触不可及 Intouchables (2011) 预告片",
      "durationSec": 125,
      "language": "zh",
      "official": false,
      "type": "trailer",
      "resolution": 1080,
      "views": 1571
    }
  ],
  "v-for-vendetta-2005": [
    {
      "provider": "youtube",
      "videoId": "4iW3f4Xu3Zw",
      "title": "V For Vendetta 20th Anniversary - Official Trailer (IGN)",
      "language": "en",
      "official": true,
      "type": "official",
      "resolution": 1080
    }
  ],
  "national-treasure-2004": [
    {
      "provider": "youtube",
      "videoId": "I0u9-5lPP4Q",
      "title": "National Treasure (2004) Official Theatrical Trailer",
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
