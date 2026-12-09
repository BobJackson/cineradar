# 影探雷达 · CineRadar

一个专注**发掘全网高分好电影、冷门遗珠与口碑分歧佳片**的暗夜影院风 Web 应用，基于 **Next.js + TypeScript + Tailwind CSS** 构建。

## 核心亮点

- **五平台评分雷达与分歧诊断**：整合豆瓣、IMDb、烂番茄、TMDB 与 Metacritic 五大平台评分，自动计算**全网综合共识分**、**跨平台标准差分歧度（σ）**、**东西方观众温差（豆瓣 vs IMDb）**以及**影评人 vs 大众温差**。
- **冷门遗珠榜 & 交互象限散点图**：基于“高质量 + 低主流曝光度 + 电影节背书”算法生成 0–100 遗珠指数，并在「主流曝光度 vs 全网口碑」散点图中高亮**黄金遗珠区**，悬停与点击即可发掘被低估的佳作。
- **口碑分歧雷达**：可视化对比豆瓣与 IMDb、影评人与观众的评价落差，专挖被宣发误伤或极具作者风格的争议神作。
- **TMDB 真实 API + 内置 43 部严选片库兜底**：
  - **开箱即用**：无需配置任何 API Key，内置 43 部跨国高分/冷门/分歧电影与 16 种 Criterion / 胶片艺术风定制海报引擎，零断图直接体验。
  - **实时解锁全网**：在项目 `.env.local` 或网页右上角「数据源配置」中填入免费 TMDB Key（以及可选 OMDb Key），即刻开启全网海量实时电影检索、真实官方海报与跨平台评分聚合。
- **盲盒抽好片 & 本地观影片单**：支持按当前筛选池随机抽片，支持「想看 / 已看过」、个人五星评分、私密观影笔记（`localStorage` 持久化）以及观影基因偏好统计。

## 快速启动

```bash
pnpm install
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可使用。

## 可选：开启 TMDB / OMDb 全网实时数据

方式一：复制 `.env.example` 为 `.env.local` 并填入密钥后重启服务：

```bash
cp .env.example .env.local
```

```env
TMDB_READ_ACCESS_TOKEN=你的_TMDB_v4_Read_Access_Token
# 或 TMDB_API_KEY=你的_TMDB_v3_API_Key
OMDB_API_KEY=你的_OMDb_API_Key
```

方式二：无需重启服务，直接点击页面右上角「内置片库 / 数据源配置」弹窗粘贴 Key 并一键测试连通性。
