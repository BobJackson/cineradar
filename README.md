# 影探雷达 · CineRadar

一个专注**发掘全网高分好电影、冷门遗珠与口碑分歧佳片**的暗夜影院风全栈 Web 应用，基于 **Next.js 16 + TypeScript + Tailwind CSS + SQLite (`node:sqlite`)** 构建。

🌐 **在线体验（GitHub Pages 静态展馆）**：https://bobjackson.github.io/cineradar/

## 核心亮点

- **206 部跨国高分电影 + SQLite 后端持久化**：内置覆盖**2024–2026 最新三大影展与奥斯卡佳作、纪录片、科幻、硬核悬疑、经典华语、拉美/东欧/伊朗/土耳其冷门佳作与世界大师经典**的 206 部完整片库（全量本地化官方高清海报），自动持久化写入 `data/cineradar.db`（WAL 模式 + 多维索引），不再受限于单次远端请求。
- **TMDB + OMDb 定时增量同步落库**：支持在界面「SQLite 控制台」一键同步，或使用 `pnpm run sync:tmdb`（可接入 Cron / Launchd 定时任务）自动抓取 TMDB 最新高分冷门佳片、演职员表与唯一最佳预告片持久落库。
- **五平台评分雷达与分歧诊断**：整合豆瓣、IMDb、烂番茄、TMDB 与 Metacritic 五大平台评分，自动计算**全网综合共识分**、**跨平台标准差分歧度（σ）**、**东西方温差**与 **0–100 冷门遗珠指数**。
- **暗金交互式世界电影地理版图 & 1950–2026 35mm 影史胶片时间轴**：基于 Natural Earth 真实矢量世界地图点亮全球 17 大影史坐标（伊朗、北欧、阿根廷、日本、台湾、墨西哥、东欧等），下方配备可横向拖拽的 35mm 胶片时间轴（支持 2024–26 最新影史刻度一键定位）。
- **编辑部策展专题 & 6 大电影节荣誉索引**：内置 6 期 MUBI/Criterion 风格主题策展片单（扇面海报 + 集邮进度条）与 6 大电影节月桂枝荣誉墙（戛纳、奥斯卡、柏林、威尼斯、金马、视与听/BBC 殿堂）。
- **单预告片去重放映 & 影人作品图谱**：内置多预告片自动去重择优引擎（每片仅保留 1 支最优主预告），并支持按任意导演/演员查看完整作品档案与合作图谱。

## 快速启动

```bash
pnpm install
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可体验，首次启动会自动初始化并填充 `data/cineradar.db`。

## 定时同步 TMDB 新片落库

1. 复制 `.env.example` 为 `.env.local` 并填写 TMDB（及可选 OMDb）密钥：

```bash
cp .env.example .env.local
```

2. 手动或通过 Cron 定时执行同步脚本，将全网高分冷门新片持久化写入 SQLite：

```bash
pnpm run sync:tmdb
```
