import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Clock,
  ExternalLink,
  Flame,
  Globe,
  Play,
  Radar,
  Sparkles,
} from "lucide-react";
import { getCollectionsForMovie } from "@/data/collections";
import { CURATED_BY_ID, CURATED_MOVIES } from "@/data/curated-movies";
import { getFestivalForAwardText } from "@/data/festivals";
import { CastAndCrewSection } from "@/components/CastAndCrewSection";
import { MovieDetailWatchlistBox } from "@/components/MovieDetailPageClient";
import { MoviePoster } from "@/components/MoviePoster";
import { ScoreRadarChart } from "@/components/ScoreRadarChart";
import { TrailerSection } from "@/components/TrailerSection";
import { getAllMoviesFromDb, getMovieByIdFromDb, upsertMoviesInDb } from "@/lib/db";
import { parseDirectorNames } from "@/lib/people";
import {
  formatPlatformScore,
  getSimilarMovies,
  PLATFORM_META,
  PLATFORM_ORDER,
} from "@/lib/scoring";
import {
  fetchTmdbMovieDetail,
  hasTmdbCredentials,
  resolveCredentials,
} from "@/lib/tmdb";
import { EnrichedMovie } from "@/types/movie";

export function generateStaticParams() {
  return CURATED_MOVIES.map((m) => ({ id: m.id }));
}

async function loadMovieById(id: string): Promise<EnrichedMovie | null> {
  if (process.env.GITHUB_PAGES === "true") {
    return CURATED_BY_ID.get(id) ?? null;
  }
  const stored = getMovieByIdFromDb(id);
  const creds = resolveCredentials();

  if (id.startsWith("tmdb-") && hasTmdbCredentials(creds)) {
    const tmdbId = Number.parseInt(id.replace("tmdb-", ""), 10);
    if (!Number.isNaN(tmdbId)) {
      const live = await fetchTmdbMovieDetail(tmdbId, creds);
      if (live) {
        upsertMoviesInDb([live]);
        return live;
      }
    }
  }
  if (stored?.tmdbId && hasTmdbCredentials(creds)) {
    const live = await fetchTmdbMovieDetail(stored.tmdbId, creds);
    if (live) {
      upsertMoviesInDb([live]);
      return live;
    }
  }
  return stored ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const movie = await loadMovieById(id);
  if (!movie) {
    return { title: "未找到影片 · 影探雷达 CineRadar" };
  }
  return {
    title: `${movie.title} (${movie.year}) 五平台评分雷达 · 影探雷达 CineRadar`,
    description: `${movie.curatorNote} 全网综合分 ${movie.metrics.consensusScore.toFixed(1)}，遗珠指数 ${movie.metrics.hiddenGemScore}。`,
  };
}

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = await loadMovieById(id);
  if (!movie) notFound();

  const similarPool =
    process.env.GITHUB_PAGES === "true" ? CURATED_MOVIES : getAllMoviesFromDb();
  const similar = getSimilarMovies(movie, similarPool, 4);

  const doubanSearchUrl = `https://search.douban.com/movie/subject_search?search_text=${encodeURIComponent(
    movie.title
  )}`;
  const imdbUrl = movie.imdbId
    ? `https://www.imdb.com/title/${movie.imdbId}/`
    : `https://www.imdb.com/find/?q=${encodeURIComponent(movie.originalTitle)}`;
  const tmdbUrl = movie.tmdbId
    ? `https://www.themoviedb.org/movie/${movie.tmdbId}`
    : `https://www.themoviedb.org/search?query=${encodeURIComponent(
        movie.originalTitle
      )}`;
  const letterboxdUrl = `https://letterboxd.com/search/${encodeURIComponent(
    movie.originalTitle
  )}/`;

  return (
    <div className="relative min-h-screen pb-20">
      {/* Full-bleed atmospheric theatrical backdrop */}
      {(movie.backdropUrl || movie.posterUrl) && (
        <div className="pointer-events-none fixed inset-x-0 top-0 h-[480px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={movie.backdropUrl || movie.posterUrl || ""}
            alt=""
            aria-hidden="true"
            className={`h-full w-full object-cover object-center ${
              movie.backdropUrl
                ? "opacity-35"
                : "scale-125 opacity-40 blur-2xl saturate-150"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08090C]/45 via-[#08090C]/78 to-[#08090C]" />
        </div>
      )}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] opacity-45 blur-3xl"
        style={{
          background: `radial-gradient(circle at 25% 18%, ${movie.palette.glow} 0%, transparent 65%)`,
        }}
      />

      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#08090C]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E6E2D8] transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回影探雷达大厅
          </Link>

          <Link href="/" className="flex items-center gap-1.5 text-xs text-[#A1A7B5]">
            <Radar className="h-4 w-4 text-[#E5A93C]" />
            <span className="font-editorial font-semibold text-[#F5F2EB]">
              影探雷达 · CineRadar
            </span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Left column */}
          <div className="mx-auto w-full max-w-[270px] md:col-span-4 md:max-w-none">
            <div className="aspect-[2/3] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <MoviePoster
                title={movie.title}
                originalTitle={movie.originalTitle}
                director={movie.director}
                year={movie.year}
                region={movie.region}
                runtime={movie.runtime}
                posterUrl={movie.posterUrl}
                palette={movie.palette}
                motif={movie.motif}
                awardsCount={movie.awards.length}
                variant="hero"
                className="h-full w-full"
              />
            </div>

            {movie.trailer && (
              <a
                href="#movie-trailer-section"
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5A93C]/45 bg-[#E5A93C]/14 px-4 py-2.5 text-xs font-semibold text-[#F5D082] transition-all hover:bg-[#E5A93C]/24"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                观看官方预告片
                {movie.trailer.duration && (
                  <span className="font-mono text-[11px] opacity-80">
                    ({movie.trailer.duration})
                  </span>
                )}
              </a>
            )}

            <MovieDetailWatchlistBox movie={movie} />
          </div>

          {/* Right column */}
          <div className="space-y-6 md:col-span-8">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#2DD4BF]/35 bg-[#2DD4BF]/12 px-3 py-1 font-mono text-xs text-[#5EEAD4]">
                  <Sparkles className="mr-1 inline h-3.5 w-3.5" />
                  遗珠指数 {movie.metrics.hiddenGemScore}/100
                </span>
                <span className="rounded-full border border-[#C084FC]/35 bg-[#C084FC]/12 px-3 py-1 font-mono text-xs text-[#E9D5FF]">
                  <Flame className="mr-1 inline h-3.5 w-3.5" />
                  分歧度 σ {movie.metrics.divergenceIndex.toFixed(2)}
                </span>
              </div>

              <h1 className="font-editorial text-4xl font-semibold text-[#F7F4ED] sm:text-5xl">
                {movie.title}
              </h1>
              <p className="mt-1.5 font-editorial text-base italic text-[#A1A7B5]">
                {movie.originalTitle}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#B6BCC9]">
                <span>{movie.year}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-4 w-4 text-[#8D95A5]" />
                  {movie.runtime} 分钟
                </span>
                <span className="inline-flex items-center gap-1">
                  <Globe className="h-4 w-4 text-[#8D95A5]" />
                  {movie.countries.join(" / ")}
                </span>
                <span className="inline-flex flex-wrap items-center gap-1">
                  <span>导演：</span>
                  {parseDirectorNames(movie.director).map((dirName, idx, arr) => (
                    <span key={dirName} className="inline-flex items-center gap-1">
                      <Link
                        href={`/person/${encodeURIComponent(dirName)}?role=director`}
                        className="font-medium text-[#F2C97D] underline-offset-4 hover:underline"
                      >
                        {dirName}
                      </Link>
                      {idx < arr.length - 1 && <span>/</span>}
                    </span>
                  ))}
                </span>
              </div>
            </div>

            {/* Five-platform radar */}
            <div className="grid grid-cols-1 gap-6 rounded-3xl border border-white/10 bg-[#10141E]/95 p-6 sm:grid-cols-12">
              <div className="flex flex-col items-center justify-center sm:col-span-5">
                <span className="text-xs tracking-wider text-[#8D95A5] uppercase">
                  全网综合评分
                </span>
                <div className="mb-4 font-mono text-4xl font-bold text-[#E5A93C]">
                  {movie.metrics.consensusScore.toFixed(1)}
                  <span className="ml-1 text-sm font-normal text-[#7E8696]">
                    / 10
                  </span>
                </div>
                <ScoreRadarChart
                  ratings={movie.ratings}
                  normalizedRatings={movie.metrics.normalizedRatings}
                  size={230}
                  accentColor={movie.palette.accent}
                />
              </div>

              <div className="flex flex-col justify-between gap-4 sm:col-span-7">
                <div className="space-y-3">
                  {PLATFORM_ORDER.map((key) => {
                    const meta = PLATFORM_META[key];
                    const entry = movie.ratings[key];
                    const norm = movie.metrics.normalizedRatings[key];

                    return (
                      <div key={key} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2 font-medium text-[#E6E2D8]">
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: meta.color }}
                            />
                            {meta.label}
                            {entry.votes && (
                              <span className="font-mono text-[11px] text-[#697082]">
                                ({entry.votes})
                              </span>
                            )}
                          </span>
                          <span
                            className="font-mono text-sm font-semibold"
                            style={{
                              color: norm !== null ? meta.color : "#64748B",
                            }}
                          >
                            {formatPlatformScore(key, entry.value)}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${norm ?? 0}%`,
                              backgroundColor: meta.color,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-[#C084FC]/25 bg-[#C084FC]/10 px-4 py-3 text-xs leading-relaxed text-[#E9D5FF]">
                  <strong className="mr-1.5 text-[#D8B4FE]">口碑分歧诊断：</strong>
                  {movie.metrics.divergenceInsight}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5A93C]/25 bg-[#E5A93C]/[0.06] p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-[#F2C97D] uppercase">
                  ✦ 影探编辑部发掘笔记
                </span>
                <span className="text-xs text-[#A1A7B5]">
                  推荐场景：{movie.watchContext}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#F3EEE4] sm:text-base">
                {movie.curatorNote}
              </p>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#B8BECB]">
              <h2 className="text-xs font-semibold tracking-wider text-[#8D95A5] uppercase">
                剧情简介
              </h2>
              <p>{movie.synopsis}</p>
              {movie.awards.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {movie.awards.map((award) => {
                    const matchedFest = getFestivalForAwardText(award);
                    if (matchedFest) {
                      return (
                        <Link
                          key={award}
                          href={`/festivals/${matchedFest.slug}`}
                          title={`浏览「${matchedFest.name}」荣誉片单`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5A93C]/30 bg-[#19150C] px-3 py-1 text-xs text-[#F2C97D] transition-all hover:border-[#E5A93C]/70 hover:bg-[#261E0E]"
                        >
                          <Award className="h-3.5 w-3.5" />
                          <span>{award}</span>
                          <ExternalLink className="h-3 w-3 opacity-60" />
                        </Link>
                      );
                    }
                    return (
                      <span
                        key={award}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5A93C]/25 bg-[#19150C] px-3 py-1 text-xs text-[#F2C97D]"
                      >
                        <Award className="h-3.5 w-3.5" />
                        {award}
                      </span>
                    );
                  })}
                </div>
              )}

              {(() => {
                const relatedCols = getCollectionsForMovie(movie.id);
                if (relatedCols.length === 0) return null;
                return (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs text-[#7E8696]">收录于策展专题：</span>
                    {relatedCols.map((col) => (
                      <Link
                        key={col.slug}
                        href={`/collections/${col.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs transition-all hover:brightness-110"
                        style={{
                          borderColor: `${col.accentColor}40`,
                          backgroundColor: `${col.accentColor}12`,
                          color: col.accentColor,
                        }}
                      >
                        <span className="font-mono text-[10px] opacity-80">
                          {col.issueNumber}
                        </span>
                        <span>{col.title}</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </Link>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Single Official Trailer Screening Stage */}
            <TrailerSection movie={movie} />

            {/* Dedicated Cast & Director Section */}
            <CastAndCrewSection movie={movie} />

            <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
              <span className="text-xs text-[#697082]">跨平台检索直达：</span>
              {[
                { label: "豆瓣影评", href: doubanSearchUrl, color: "#2CB67D" },
                { label: "IMDb", href: imdbUrl, color: "#F5C518" },
                { label: "TMDB", href: tmdbUrl, color: "#22B8CF" },
                { label: "Letterboxd", href: letterboxdUrl, color: "#F97316" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-[#E6E2D8] transition-colors hover:border-white/25 hover:bg-white/10"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: link.color }}
                  />
                  {link.label}
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        {similar.length > 0 && (
          <section className="mt-14 border-t border-white/10 pt-8">
            <h2 className="mb-4 font-editorial text-xl font-semibold text-[#F7F4ED]">
              同频好片延伸发掘
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {similar.map((sim) => (
                <Link
                  key={sim.id}
                  href={`/movie/${sim.id}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111520] transition-all hover:-translate-y-1 hover:border-[#E5A93C]/45"
                >
                  <div className="aspect-[2/3] w-full overflow-hidden">
                    <MoviePoster
                      title={sim.title}
                      originalTitle={sim.originalTitle}
                      director={sim.director}
                      year={sim.year}
                      region={sim.region}
                      runtime={sim.runtime}
                      posterUrl={sim.posterUrl}
                      palette={sim.palette}
                      motif={sim.motif}
                      awardsCount={sim.awards.length}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-1 text-sm font-semibold text-[#F5F2EB] group-hover:text-[#F2C97D]">
                      {sim.title}
                    </p>
                    <div className="mt-1 flex items-center justify-between font-mono text-xs text-[#8D95A5]">
                      <span>{sim.year}</span>
                      <span className="text-[#E5A93C]">
                        综合 {sim.metrics.consensusScore.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
