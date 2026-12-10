import { CURATED_BY_ID } from "@/data/curated-movies";
import { CuratedCollection, EnrichedMovie } from "@/types/movie";

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    slug: "cannes-undercurrents",
    issueNumber: "ISSUE 01",
    title: "戛纳场刊与金棕榈的暗流",
    englishTitle: "Cannes Undercurrents & Palm Laureates",
    tagline: "当作者美学遇上锋利时代切口：近十年戛纳主竞赛最具后劲的七场银幕震荡。",
    editorialIntro:
      "克鲁瓦塞特大道的红毯从不缺喧哗，但真正留在影史里的，是那些在戛纳卢米埃尔大厅放映后让人久久无法离座的克制之作。从李沧东创纪录的场刊 3.8 分《燃烧》，到奉俊昊全票夺魁的《寄生虫》，再到茹斯汀·特里耶、瑟琳·席安玛与是枝裕和——这一组片单串起当代世界电影最尖锐也最温柔的作者脉络。",
    curatorName: "CineRadar 策展部",
    accentColor: "#E5A93C",
    glowColor: "rgba(229, 169, 60, 0.28)",
    tags: ["戛纳主竞赛", "金棕榈", "当代作者美学"],
    entries: [
      {
        movieId: "burning-2018",
        chapterLabel: "01 · 场刊奇迹",
        essayNote:
          "以戛纳历史最高场刊 3.8 分奠定本专题基调：无声燃烧的阶层虚无，是最纯粹的现代电影诗学。",
      },
      {
        movieId: "parasite-2019",
        chapterLabel: "02 · 全票金棕榈",
        essayNote:
          "把高度娱乐化的类型片调度与刀刀见血的阶级建筑学合二为一，开启金棕榈与奥斯卡双冠新纪元。",
      },
      {
        movieId: "portrait-of-a-lady-on-fire-2019",
        chapterLabel: "03 · 凝视美学",
        essayNote:
          "几乎摒弃配乐的布列塔尼孤岛肖像画，用篝火、画笔与第 28 页完成当代电影最极致的女性凝视。",
      },
      {
        movieId: "anatomy-of-a-fall-2023",
        chapterLabel: "04 · 法庭解剖",
        essayNote:
          "2023 金棕榈得主，借一桩雪山坠楼悬案层层剥开现代亲密关系中隐秘的权力失衡。",
      },
      {
        movieId: "shoplifters-2018",
        chapterLabel: "05 · 边缘微光",
        essayNote:
          "是枝裕和在逼仄老屋里搭起非血缘的避风港，安藤樱的审讯室落泪成为戛纳影史经典瞬间。",
      },
      {
        movieId: "decision-to-leave-2022",
        chapterLabel: "06 · 东亚迷魂记",
        essayNote:
          "朴赞郁凭借出神入化的蒙太奇转场斩获最佳导演，把侦查与窥视拍成一场涨潮时的悬爱挽歌。",
      },
      {
        movieId: "monster-2023",
        chapterLabel: "07 · 温柔收束",
        essayNote:
          "坂元裕二的三重罗生门剧本与坂本龙一遗作琴声，为整趟戛纳巡礼落下最清澈的尾音。",
      },
    ],
  },
  {
    slug: "mind-bending-labyrinths",
    issueNumber: "ISSUE 02",
    title: "两小时内的极致烧脑与叙事迷宫",
    englishTitle: "Precision Scripts & Reality Labyrinths",
    tagline: "不需要两亿美元特效，只需一间客厅、一间陪审室或一根火柴，就足以颠覆你的现实认知。",
    editorialIntro:
      "顶级悬疑与烧脑电影的真正魔力，从不靠廉价的强行反转，而在于精密的文本建构与心理压迫感。从 5 万美元拍出的量子晚宴《彗星来的那一夜》，到启发《盗梦空间》的今敏梦境狂想《红辣椒》，再到仅凭十二把椅子封神的《十二怒汉》——建议关掉手机，把注意力全部交给银幕。",
    curatorName: "CineRadar 剧作组",
    accentColor: "#60A5FA",
    glowColor: "rgba(96, 165, 250, 0.28)",
    tags: ["精密剧本", "极致烧脑", "心理惊悚"],
    entries: [
      {
        movieId: "coherence-2013",
        chapterLabel: "01 · 量子客厅",
        essayNote:
          "89 分钟、五万美元预算却信息量爆炸，停电后那扇推开的门是独立科幻史上最惊艳的脑洞起点。",
      },
      {
        movieId: "paprika-2006",
        chapterLabel: "02 · 梦境狂想",
        essayNote:
          "今敏 90 分钟无间断神级转场，让潜意识百鬼夜行与现实世界彻底失控合流。",
      },
      {
        movieId: "cure-1997",
        chapterLabel: "03 · 催眠深渊",
        essayNote:
          "零 Jump Scare 却令奉俊昊奉为神作的心理惊悚典范：声音设计与空旷留白直击潜意识暗面。",
      },
      {
        movieId: "12-angry-men-1957",
        chapterLabel: "04 · 逻辑圣经",
        essayNote:
          "闷热夏日里的 96 分钟极致推演，单靠台词与人性偏见的角力，把单场景戏剧推向影史珠峰。",
      },
      {
        movieId: "incendies-2010",
        chapterLabel: "05 · 宿命反转",
        essayNote:
          "维伦纽瓦的现代版《俄狄浦斯王》，一封遗嘱串联跨越战火的两代悲剧，结尾倒吸冷气的一瞬终生难忘。",
      },
      {
        movieId: "mulholland-drive-2001",
        chapterLabel: "06 · 终极迷宫",
        essayNote:
          "大卫·林奇的蓝色盒子与 Silencio 剧院，既是 21 世纪头号解谜神片，更是好莱坞美梦的安魂曲。",
      },
    ],
  },
  {
    slug: "east-asian-family",
    issueNumber: "ISSUE 03",
    title: "东亚家庭的隐痛、沉默与微光",
    englishTitle: "East Asian Families: Silence & Sunlight",
    tagline: "我们最熟悉的餐桌、阴影与欲言又止——照见华语与东亚电影最动人的家族史诗。",
    editorialIntro:
      "在东亚文化语境里，家人之间最浓烈的情感往往藏在沉默、苛责与背影里。从杨德昌透过台北高楼玻璃凝视三代人流年的《一一》，到钟孟宏令人窒息却终究温柔的《阳光普照》，再到胡波苍茫的长镜头孤品《大象席地而坐》——这一组电影值得在不同人生阶段反复重看。",
    curatorName: "CineRadar 东亚专题组",
    accentColor: "#2DD4BF",
    glowColor: "rgba(45, 212, 191, 0.28)",
    tags: ["华语巅峰", "东亚语境", "家庭史诗"],
    entries: [
      {
        movieId: "yi-yi-2000",
        chapterLabel: "01 · 台北流年",
        essayNote:
          "豆瓣 9.1 与 MTC 94 共同认证的华语现代性巅峰，洋洋的相机拍下了每个成年人不愿面对的背面。",
      },
      {
        movieId: "a-sun-2019",
        chapterLabel: "02 · 阴影之下",
        essayNote:
          "“这世界最公平的是太阳”，钟孟宏把东亚父子间笨拙、严苛却又深沉的爱拍得刀刀见血。",
      },
      {
        movieId: "a-brighter-summer-day-1991",
        chapterLabel: "03 · 时代挽歌",
        essayNote:
          "1960 年代闷热夏夜里的青春与家庭崩塌，华语电影最宏大也最令人心碎的时代切片。",
      },
      {
        movieId: "an-elephant-sitting-still-2018",
        chapterLabel: "04 · 荒原远行",
        essayNote:
          "华北灰蒙蒙的工业小城里，四个被生活逼到墙角的灵魂共同望向满洲里那头席地而坐的大象。",
      },
      {
        movieId: "shoplifters-2018",
        chapterLabel: "05 · 重建家园",
        essayNote:
          "当原生血缘成为枷锁，是枝裕和用一群边缘人彼此拥抱的体温重新定义了“家人”的含义。",
      },
      {
        movieId: "everything-everywhere-all-at-once-2022",
        chapterLabel: "06 · 宇宙和解",
        essayNote:
          "借狂野多重宇宙外衣包裹最质朴的东亚母女创伤，在虚无尽头以两块沉默的石头达成温柔和解。",
      },
    ],
  },
  {
    slug: "midnight-solitude",
    issueNumber: "ISSUE 04",
    title: "深夜独处：微醺、海风与温柔治愈",
    englishTitle: "Midnight Solitude & Analog Warmth",
    tagline: "献给疲惫夜晚、雨声窗边与独自一人的两小时——让模拟磁带、霓虹与微风替你重启。",
    editorialIntro:
      "有些电影天生只属于夜晚和独自一人。它们不急于制造戏剧冲突，而是邀请你坐进役所广司播放老摇滚磁带的清晨货车，或是徘徊在九十年代香港潮湿的霓虹窄巷，抑或重看一卷褪色的九十年代土耳其海滨 DV。关上主灯，留一盏暖黄台灯，慢慢看。",
    curatorName: "CineRadar 深夜放映厅",
    accentColor: "#FB7185",
    glowColor: "rgba(251, 113, 133, 0.28)",
    tags: ["深夜独处", "治愈重启", "胶片浪漫"],
    entries: [
      {
        movieId: "perfect-days-2023",
        chapterLabel: "01 · 木漏日诗篇",
        essayNote:
          "清晨磁带、午休胶片与文库本，维姆·文德斯用极简日常治愈所有现代焦虑。",
      },
      {
        movieId: "chungking-express-1994",
        chapterLabel: "02 · 霓虹心动",
        essayNote:
          "过期凤梨罐头与《California Dreamin'》，王家卫最轻盈灵动的一剂深夜失恋解药。",
      },
      {
        movieId: "in-the-mood-for-love-2000",
        chapterLabel: "03 · 昏黄窄巷",
        essayNote:
          "小提琴旋律与二十余套旗袍织成的东方暧昧巅峰，越安静的夜越能听见克制下的惊雷。",
      },
      {
        movieId: "aftersun-2022",
        chapterLabel: "04 · 记忆琥珀",
        essayNote:
          "阳光最灿烂的土耳其暑假背面藏着二十年后才懂的温柔隐痛，后劲绵长如海浪。",
      },
      {
        movieId: "past-lives-2023",
        chapterLabel: "05 · 纽约告别",
        essayNote:
          "跨越二十四年的“因缘”重逢，没有狗血撕扯，只有街头两分钟长镜头里最体面的道别。",
      },
      {
        movieId: "the-worst-person-in-the-world-2021",
        chapterLabel: "06 · 三十岁奔跑",
        essayNote:
          "全城时间静止、奔跑在奥斯陆夏日街道的那一刻，温柔接纳所有年轻人的摇摆与不完美。",
      },
      {
        movieId: "stalker-alt-tokyo-godfathers-2003",
        chapterLabel: "07 · 冬夜奇迹",
        essayNote:
          "平安夜东京街头的三个流浪者与弃婴，笑中带泪的满格温暖，适合作为本专题最亮堂的收尾。",
      },
    ],
  },
  {
    slug: "polarizing-auteurs",
    issueNumber: "ISSUE 05",
    title: "口碑撕裂：影评人封神与大众争议孤品",
    englishTitle: "Polarizing Visions & Radical Auteurs",
    tagline: "五平台分歧度 σ 最高的一批“异端”电影——要么昏昏欲睡，要么奉为毕生挚爱。",
    editorialIntro:
      "如果一部电影让所有人都觉得“还不错”，它大概率也是安全而平庸的。这份片单专为不怕冒险的影迷策划：它们在豆瓣、IMDb 与专业影评圈之间撕开超过 1.5 到 2.0 分的鸿沟。抛开传统剧情片预期，把它们当作一场纯粹的声音、时间与梦境实验去体验。",
    curatorName: "CineRadar 分歧实验室",
    accentColor: "#C084FC",
    glowColor: "rgba(192, 132, 252, 0.28)",
    tags: ["高分歧争议", "先锋视听", "作者孤品"],
    entries: [
      {
        movieId: "long-days-journey-into-night-2018",
        chapterLabel: "01 · 造梦长镜头",
        essayNote:
          "豆瓣 6.9 与 MTC 88 的极致撕裂标本：摘下爱情片宣发滤镜，它是一台潮湿迷离的 3D 梦境机器。",
      },
      {
        movieId: "babylon-2022",
        chapterLabel: "02 · 癫狂情书",
        essayNote:
          "北美烂番茄仅 57%，却让无数铁杆影迷热泪盈眶——献给默片黄金年代最失控也最滚烫的爵士葬礼。",
      },
      {
        movieId: "under-the-skin-2013",
        chapterLabel: "03 · 异星凝视",
        essayNote:
          "影评人盛赞 21 世纪十佳、大众却直呼看不懂，米卡·莱维的弦乐与偷拍镜头构成罕见先锋美学。",
      },
      {
        movieId: "the-zone-of-interest-2023",
        chapterLabel: "04 · 墙外轰鸣",
        essayNote:
          "不展示一帧直接暴力，全凭奥斯卡最佳音效让“平庸之恶”化作令人毛骨悚然的低频震颤。",
      },
      {
        movieId: "the-tree-of-life-2011",
        chapterLabel: "05 · 宇宙交响",
        essayNote:
          "当年戛纳金棕榈现场掌声与嘘声齐飞，马力克把宇宙大爆炸与德州童年揉成宏大视觉诗。",
      },
      {
        movieId: "tenet-2020",
        chapterLabel: "06 · 时间钳形",
        essayNote:
          "诺兰最冰冷也最极客的视听迷宫，二刷读懂尼尔的告别后往往会彻底改观。",
      },
    ],
  },
  {
    slug: "timeless-monuments",
    issueNumber: "ISSUE 06",
    title: "跨文化零分歧：全球影迷共识殿堂",
    englishTitle: "Universal Acclaim Across Six Nations",
    tagline: "横跨伊朗、巴西、德国、阿根廷、日本与韩国：五平台一致高分、闭眼入坑零踩雷。",
    editorialIntro:
      "有些故事拥有穿透语言、国界与时代的普世力量。这份片单精选站内五平台综合共识最高、且评分分歧极低的七部跨国丰碑：无论你是刚入坑电影的观众，还是挑剔的资深影迷，每一部都足以刷新你对电影叙事力量的想象。",
    curatorName: "CineRadar 影史档案馆",
    accentColor: "#F59E0B",
    glowColor: "rgba(245, 158, 11, 0.28)",
    tags: ["全网共识", "跨国佳作", "闭眼必看"],
    entries: [
      {
        movieId: "12-angry-men-1957",
        chapterLabel: "01 · 零分歧珠峰",
        essayNote:
          "豆瓣 9.4 / IMDb 9.0 / 烂番茄 100% / MTC 97，近七十年依然无懈可击的影史第一共识神作。",
      },
      {
        movieId: "spirited-away-2001",
        chapterLabel: "02 · 奇幻永恒",
        essayNote:
          "宫崎骏献给全人类的海上电车童话，柏林金熊与奥斯卡双料认证的成长圣经。",
      },
      {
        movieId: "the-lives-of-others-2006",
        chapterLabel: "03 · 良知奏鸣",
        essayNote:
          "柏林墙阴霾下的微弱人性之光，“不，这是给我的”成就 21 世纪最温柔的结尾之一。",
      },
      {
        movieId: "a-separation-2011",
        chapterLabel: "04 · 道德钟表",
        essayNote:
          "没有一个反派却张力拉满的伊朗剧本神作，五平台齐刷刷封神。",
      },
      {
        movieId: "city-of-god-2002",
        chapterLabel: "05 · 烈日史诗",
        essayNote:
          "机关枪般凌厉的剪辑节奏与里约贫民窟二十年血色轮回，拉美电影不可逾越的高峰。",
      },
      {
        movieId: "memories-of-murder-2003",
        chapterLabel: "06 · 时代凝视",
        essayNote:
          "奉俊昊把荒诞幽默与无边寒意熔于一炉，最后直视镜头的一瞬定格亚洲犯罪片巅峰。",
      },
      {
        movieId: "the-secret-in-their-eyes-2009",
        chapterLabel: "07 · 深情谜面",
        essayNote:
          "五分钟俯冲球场一镜到底配以跨越二十五年的克制深情，阿根廷国宝级奥斯卡最佳外语片。",
      },
    ],
  },
  {
    slug: "critics-vs-audience",
    issueNumber: "ISSUE 07",
    title: "影评人打低分，观众却奉为神作",
    englishTitle: "Critics Underrated, Audiences Adored",
    tagline: "专业媒体给烂番茄或 40–50 分又如何？真正留在千万观众记忆里的情感与爽感，从来不由单一影评榜单定义。",
    editorialIntro:
      "打破榜单的“影展精英滤镜”，这一期专门致敬被欧美专业影评人严重低估、却被大众与时间彻底平反的口碑逆袭神作：从豆瓣 8.9 vs MTC 30 的世纪分歧之王《蝴蝶效应》，到豆瓣 8.3 vs 烂番茄 46% 的冰封灾难标杆《后天》，再到《触不可及》《白日梦想家》《康斯坦丁》《大话西游之大圣娶亲》——它们证明了好电影最动人的刻度，往往藏在观众走出影院后的心跳与眼泪里。",
    curatorName: "CineRadar 口碑分歧组",
    accentColor: "#38BDF8",
    glowColor: "rgba(56, 189, 248, 0.28)",
    tags: ["观众封神", "口碑逆袭", "影评人低估"],
    entries: [
      {
        movieId: "the-butterfly-effect-2004",
        chapterLabel: "01 · 世纪翻案王",
        essayNote:
          "豆瓣 8.9 vs MTC 30 / 烂番茄 34%：西方影评人嫌它“过度戏剧化”，却用极致的宿命遗憾征服了一代观众。",
      },
      {
        movieId: "the-day-after-tomorrow-2004",
        chapterLabel: "02 · 冰封奇观",
        essayNote:
          "豆瓣 8.3 vs 烂番茄 46%：科学考据可以挑刺，但海啸涌入曼哈顿与焚书取暖的影院震撼力二十年无人超越。",
      },
      {
        movieId: "the-intouchables-2011",
        chapterLabel: "03 · 9.3 治愈奇迹",
        essayNote:
          "豆瓣 9.3 / IMDb 8.5 vs MTC 57：部分美国媒体嫌它“过于温情讨巧”，但全球观众用近百万高分投出了最诚实的眼泪。",
      },
      {
        movieId: "the-secret-life-of-walter-mitty-2013",
        chapterLabel: "04 · 打工人圣经",
        essayNote:
          "豆瓣 8.6 vs 烂番茄 52%：本·斯蒂勒把格陵兰冰海与冰岛长板拍成写给每个困在格子间灵魂的情书。",
      },
      {
        movieId: "a-chinese-odyssey-part-two-1995",
        chapterLabel: "05 · 华语宿命图腾",
        essayNote:
          "从当年票房遇冷到豆瓣 9.2 殿堂封神，跨文化温差挡不住《一生所爱》在华语语境里的永恒穿透力。",
      },
      {
        movieId: "constantine-2005",
        chapterLabel: "06 · 哥特邪典逆袭",
        essayNote:
          "豆瓣 8.1 vs 烂番茄 46%：基努·里维斯与蒂尔达·斯文顿撑起了二十年最迷人的暗黑驱魔美学。",
      },
      {
        movieId: "real-steel-2011",
        chapterLabel: "07 · 钢铁热血",
        essayNote:
          "豆瓣 8.4 vs MTC 56：经典热血套路被休·杰克曼的影子拳燃出滚烫父子情，堪称最被低估的合家欢爽片。",
      },
      {
        movieId: "equilibrium-2002",
        chapterLabel: "08 · 枪斗术遗珠",
        essayNote:
          "豆瓣 7.9 / IMDb 7.3 vs MTC 33：克里斯蒂安·贝尔用反乌托邦禁欲美学打出了影史独一份的冷峻枪斗术。",
      },
      {
        movieId: "national-treasure-2004",
        chapterLabel: "09 · 夺宝童年神作",
        essayNote:
          "豆瓣 8.0 vs MTC 39：尼古拉斯·凯奇一本正经“偷走独立宣言”，丝滑过瘾的解谜节奏至今百看不厌。",
      },
    ],
  },
  {
    slug: "epic-disaster-spectacle",
    issueNumber: "ISSUE 08",
    title: "末日冰封与史诗奇观：大银幕灾难美学",
    englishTitle: "Cataclysm & Grand Cinema Spectacle",
    tagline: "当海啸、极寒、巨兽与废土风暴席卷银幕——人类在天地巨变面前最震撼的工业奇观与微光坚守。",
    editorialIntro:
      "灾难电影和顶级高概念商业片，天生是为大银幕与重低音而生的视觉艺术。这一期汇聚了《后天》的瞬间冰封纽约、《泰坦尼克号》的北大西洋绝唱、《2012》的地貌级崩塌、《釜山行》的高铁人性炼狱、《流浪地球2》的太空电梯与月球危机，以及《疯狂的麦克斯4》《环太平洋》《火星救援》——关掉灯光、调高音量，把感官彻底交给银幕。",
    curatorName: "CineRadar 视听奇观组",
    accentColor: "#F97316",
    glowColor: "rgba(249, 115, 22, 0.30)",
    tags: ["灾难史诗", "工业奇观", "视听炸裂"],
    entries: [
      {
        movieId: "the-day-after-tomorrow-2004",
        chapterLabel: "01 · 冰封纽约",
        essayNote:
          "二十一世纪自然灾难片开山标杆：海啸倒灌曼哈顿与瞬间寒潮定格了一代人的银幕敬畏。",
      },
      {
        movieId: "titanic-1997",
        chapterLabel: "02 · 影史绝唱",
        essayNote:
          "卡梅隆以 11 项奥斯卡认证证明，最顶级的灾难工业奇观终究要落回人类最滚烫的爱与体面。",
      },
      {
        movieId: "the-wandering-earth-2-2023",
        chapterLabel: "03 · 东方重工史诗",
        essayNote:
          "太空电梯九万公里直冲苍穹与月球核爆引信，将中国科幻灾难片的工业上限推至全新高度。",
      },
      {
        movieId: "train-to-busan-2016",
        chapterLabel: "04 · 高铁人性炼狱",
        essayNote:
          "把丧尸灾难压缩进飞驰列车，每一节车厢都在拷问自私、牺牲与父爱。",
      },
      {
        movieId: "2012-2009",
        chapterLabel: "05 · 末日终极拆迁",
        essayNote:
          "艾默里奇毫无保留的感官奇观盛宴：地裂、火山与喜马拉雅方舟带来最直给的肾上腺素狂飙。",
      },
      {
        movieId: "the-impossible-2012",
        chapterLabel: "06 · 写实海啸",
        essayNote:
          "零炫技滤镜直面 2004 年南亚海啸的真实恐惧与母子相守，后劲强烈到令人窒息。",
      },
      {
        movieId: "the-mist-2007",
        chapterLabel: "07 · 迷雾深渊",
        essayNote:
          "外部巨兽只是引子，超市里失控的集体恐慌与影史最残酷的五分钟结局才是终极震撼。",
      },
      {
        movieId: "mad-max-fury-road-2015",
        chapterLabel: "08 · 废土交响",
        essayNote:
          "实拍火焰、沙尘暴与喷火吉他轰鸣两小时，把末世求生拍成二十一世纪动作美学巅峰。",
      },
      {
        movieId: "pacific-rim-2013",
        chapterLabel: "09 · 巨物机甲浪漫",
        essayNote:
          "香港暴雨夜里重型机甲拎起万吨货轮迎战深海怪兽，特摄迷与科幻迷的终极视听狂欢。",
      },
    ],
  },
];

export interface ResolvedCollection extends CuratedCollection {
  movies: {
    movie: EnrichedMovie;
    essayNote: string;
    chapterLabel?: string;
  }[];
  stats: {
    count: number;
    avgConsensus: number;
    totalRuntimeHours: string;
    avgHiddenGem: number;
  };
}

export function resolveCollection(
  collection: CuratedCollection
): ResolvedCollection {
  const movies: ResolvedCollection["movies"] = [];
  for (const entry of collection.entries) {
    const movie = CURATED_BY_ID.get(entry.movieId);
    if (!movie) continue;
    movies.push({
      movie,
      essayNote: entry.essayNote,
      chapterLabel: entry.chapterLabel,
    });
  }

  const count = movies.length;
  const avgConsensus =
    count > 0
      ? Number(
          (
            movies.reduce(
              (acc, item) => acc + item.movie.metrics.consensusScore,
              0
            ) / count
          ).toFixed(1)
        )
      : 0;
  const avgHiddenGem =
    count > 0
      ? Math.round(
          movies.reduce(
            (acc, item) => acc + item.movie.metrics.hiddenGemScore,
            0
          ) / count
        )
      : 0;
  const totalMins = movies.reduce((acc, item) => acc + item.movie.runtime, 0);
  const totalRuntimeHours = `${(totalMins / 60).toFixed(1)} 小时`;

  return {
    ...collection,
    movies,
    stats: {
      count,
      avgConsensus,
      totalRuntimeHours,
      avgHiddenGem,
    },
  };
}

export const RESOLVED_COLLECTIONS: ResolvedCollection[] =
  CURATED_COLLECTIONS.map(resolveCollection);

export function getCollectionBySlug(slug: string): ResolvedCollection | null {
  return RESOLVED_COLLECTIONS.find((c) => c.slug === slug) ?? null;
}

export function getCollectionsForMovie(
  movieId: string
): ResolvedCollection[] {
  return RESOLVED_COLLECTIONS.filter((col) =>
    col.movies.some((m) => m.movie.id === movieId)
  );
}
