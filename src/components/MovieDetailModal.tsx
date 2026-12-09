"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  Globe,
  Loader2,
  Play,
  Radar,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { getCollectionsForMovie } from "@/data/collections";
import { getFestivalForAwardText } from "@/data/festivals";
import { CastAndCrewSection } from "@/components/CastAndCrewSection";
import { MoviePoster } from "@/components/MoviePoster";
import { ScoreRadarChart } from "@/components/ScoreRadarChart";
import { TrailerSection } from "@/components/TrailerSection";
import { parseDirectorNames } from "@/lib/people";
import {
  formatPlatformScore,
  PLATFORM_META,
  PLATFORM_ORDER,
} from "@/lib/scoring";
import {
  EnrichedMovie,
  FestivalSlug,
  PersonRole,
  WatchlistEntry,
} from "@/types/movie";

interface MovieDetailModalProps {
  movie: EnrichedMovie | null;
  similarMovies: EnrichedMovie[];
  watchlistEntry?: WatchlistEntry;
  loadingLiveDetail?: boolean;
  autoPlayTrailer?: boolean;
  filmCountMap?: Map<string, number>;
  onClose: () => void;
  onSelectMovie: (movie: EnrichedMovie) => void;
  onSelectPerson?: (name: string, role: PersonRole) => void;
  onSelectFestival?: (slug: FestivalSlug) => void;
  onUpsertWatchlist: (
    movie: EnrichedMovie,
    patch: Partial<Pick<WatchlistEntry, "status" | "userRating" | "note">>
  ) => void;
  onRemoveWatchlist: (movieId: string) => void;
}

export function MovieDetailModal({
  movie,
  similarMovies,
  watchlistEntry,
  loadingLiveDetail = false,
  autoPlayTrailer = false,
  filmCountMap,
  onClose,
  onSelectMovie,
  onSelectPerson,
  onSelectFestival,
  onUpsertWatchlist,
  onRemoveWatchlist,
}: MovieDetailModalProps) {
  const [noteEdits, setNoteEdits] = useState<Record<string, string>>({});
  const noteDraft = movie
    ? (noteEdits[movie.id] ?? watchlistEntry?.note ?? "")
    : "";

  useEffect(() => {
    if (!movie) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [movie, onClose]);

  if (!movie) return null;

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-detail-title"
    >
      <div
        className="animate-cinema-in relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0C0F16] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: `0 30px 100px -20px ${movie.palette.glow}`,
        }}
      >
        {/* Atmospheric poster/backdrop cinema header */}
        {(movie.backdropUrl || movie.posterUrl) && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={movie.backdropUrl || movie.posterUrl || ""}
              alt=""
              aria-hidden="true"
              className={`h-full w-full object-cover object-center ${
                movie.backdropUrl
                  ? "opacity-35"
                  : "scale-125 opacity-35 blur-2xl saturate-150"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0C0F16]/45 via-[#0C0F16]/80 to-[#0C0F16]" />
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-45 blur-3xl"
          style={{
            background: `radial-gradient(circle at 25% 20%, ${movie.palette.glow} 0%, transparent 65%)`,
          }}
        />

        {/* Top floating controls */}
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/8 bg-[#0C0F16]/85 px-5 py-3.5 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-2.5 text-xs text-[#A1A7B5]">
            <Radar className="h-4 w-4 text-[#E5A93C]" />
            <span>影探五维评分档案</span>
            {loadingLiveDetail && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/8 px-2 py-0.5 text-[11px] text-[#38BDF8]">
                <Loader2 className="h-3 w-3 animate-spin" />
                同步实时详情…
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/movie/${movie.id}`}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-[#CBD5E1] transition-colors hover:border-white/25 hover:text-white"
            >
              独立详情页
              <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭弹窗"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#CBD5E1] transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative z-10 p-5 sm:p-7">
          {/* Top info grid */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
            {/* Poster column */}
            <div className="mx-auto w-full max-w-[230px] md:col-span-4 md:max-w-none">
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
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5A93C]/40 bg-[#E5A93C]/14 px-3.5 py-2.5 text-xs font-semibold text-[#F5D082] transition-all hover:bg-[#E5A93C]/24"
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

              {/* Watchlist quick panel */}
              <div className="mt-4 rounded-2xl border border-white/10 bg-[#111520] p-3.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onUpsertWatchlist(movie, { status: "want" })}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                      watchlistEntry?.status === "want"
                        ? "border-[#E5A93C]/55 bg-[#E5A93C]/18 text-[#F5D082]"
                        : "border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/10"
                    }`}
                  >
                    {watchlistEntry?.status === "want" ? (
                      <BookmarkCheck className="h-3.5 w-3.5" />
                    ) : (
                      <Bookmark className="h-3.5 w-3.5" />
                    )}
                    想看
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpsertWatchlist(movie, { status: "watched" })
                    }
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                      watchlistEntry?.status === "watched"
                        ? "border-[#2CB67D]/55 bg-[#2CB67D]/18 text-[#6EE7B7]"
                        : "border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/10"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    已看过
                  </button>
                </div>

                {/* Personal star rating + short note */}
                <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-3">
                  <span className="text-[11px] text-[#8D95A5]">我的打分</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = (watchlistEntry?.userRating ?? 0) >= star;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            onUpsertWatchlist(movie, {
                              status: watchlistEntry?.status ?? "watched",
                              userRating: star,
                            })
                          }
                          aria-label={`打 ${star} 星`}
                          className="p-0.5 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              active
                                ? "fill-[#E5A93C] text-[#E5A93C]"
                                : "text-white/25 hover:text-[#E5A93C]/70"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {watchlistEntry && (
                  <div className="mt-2.5 space-y-2">
                    <textarea
                      value={noteDraft}
                      onChange={(e) =>
                        setNoteEdits((prev) => ({
                          ...prev,
                          [movie.id]: e.target.value,
                        }))
                      }
                      onBlur={() =>
                        onUpsertWatchlist(movie, { note: noteDraft.trim() })
                      }
                      placeholder="写一句私人观影笔记（自动本地保存）…"
                      rows={2}
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#090B10] px-2.5 py-2 text-xs text-[#E6E2D8] placeholder:text-[#5B6273] focus:border-[#E5A93C]/50 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveWatchlist(movie.id)}
                      className="inline-flex items-center gap-1 text-[11px] text-[#7E8696] transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3 w-3" />
                      移出个人片单
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Content & Radar column */}
            <div className="space-y-5 md:col-span-8">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#2DD4BF]/35 bg-[#2DD4BF]/12 px-2.5 py-0.5 font-mono text-[11px] text-[#5EEAD4]">
                    <Sparkles className="mr-1 inline h-3 w-3" />
                    遗珠指数 {movie.metrics.hiddenGemScore}/100
                  </span>
                  <span className="rounded-full border border-[#C084FC]/35 bg-[#C084FC]/12 px-2.5 py-0.5 font-mono text-[11px] text-[#E9D5FF]">
                    <Flame className="mr-1 inline h-3 w-3" />
                    分歧度 σ {movie.metrics.divergenceIndex.toFixed(2)}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-[#A1A7B5]">
                    {movie.dataOrigin === "tmdb+omdb"
                      ? "TMDB + OMDb 实时"
                      : movie.dataOrigin === "tmdb"
                        ? "TMDB 实时同步"
                        : "影探严选基准库"}
                  </span>
                </div>

                <h2
                  id="movie-detail-title"
                  className="font-editorial text-3xl font-semibold text-[#F7F4ED] sm:text-4xl"
                >
                  {movie.title}
                </h2>
                <p className="mt-1 font-editorial text-sm italic text-[#A1A7B5]">
                  {movie.originalTitle}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#B6BCC9]">
                  <span>{movie.year}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#8D95A5]" />
                    {movie.runtime} 分钟
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Globe className="h-3.5 w-3.5 text-[#8D95A5]" />
                    {movie.countries.join(" / ")}
                  </span>
                  <span className="inline-flex flex-wrap items-center gap-1">
                    <span>导演：</span>
                    {parseDirectorNames(movie.director).map((dirName, idx, arr) => (
                      <React.Fragment key={dirName}>
                        {onSelectPerson ? (
                          <button
                            type="button"
                            onClick={() => onSelectPerson(dirName, "director")}
                            className="font-medium text-[#F2C97D] underline-offset-4 hover:underline"
                          >
                            {dirName}
                          </button>
                        ) : (
                          <Link
                            href={`/person/${encodeURIComponent(dirName)}?role=director`}
                            className="font-medium text-[#F2C97D] underline-offset-4 hover:underline"
                          >
                            {dirName}
                          </Link>
                        )}
                        {idx < arr.length - 1 && <span>/</span>}
                      </React.Fragment>
                    ))}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {movie.genres.map((g) => (
                    <span
                      key={g}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-[#CBD5E1]"
                    >
                      {g}
                    </span>
                  ))}
                  {movie.moods.map((m) => (
                    <span
                      key={m}
                      className="rounded-lg border border-[#E5A93C]/25 bg-[#E5A93C]/8 px-2.5 py-0.5 text-xs text-[#F2C97D]"
                    >
                      #{m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Multi-Platform Radar & Breakdown Card */}
              <div className="grid grid-cols-1 gap-5 rounded-2xl border border-white/10 bg-[#10141E] p-4 sm:grid-cols-12 sm:p-5">
                <div className="flex flex-col items-center justify-center sm:col-span-5">
                  <div className="mb-4 text-center">
                    <span className="text-[11px] tracking-wider text-[#8D95A5] uppercase">
                      全网综合评分
                    </span>
                    <div className="font-mono text-3xl font-bold text-[#E5A93C]">
                      {movie.metrics.consensusScore.toFixed(1)}
                      <span className="ml-1 text-xs font-normal text-[#7E8696]">
                        / 10
                      </span>
                    </div>
                  </div>
                  <ScoreRadarChart
                    ratings={movie.ratings}
                    normalizedRatings={movie.metrics.normalizedRatings}
                    size={215}
                    accentColor={movie.palette.accent}
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 sm:col-span-7">
                  <div className="space-y-2.5">
                    {PLATFORM_ORDER.map((key) => {
                      const meta = PLATFORM_META[key];
                      const entry = movie.ratings[key];
                      const norm = movie.metrics.normalizedRatings[key];

                      return (
                        <div key={key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 font-medium text-[#E6E2D8]">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: meta.color }}
                              />
                              {meta.label}
                              {entry.votes && (
                                <span className="font-mono text-[10px] text-[#697082]">
                                  ({entry.votes})
                                </span>
                              )}
                            </span>
                            <span
                              className="font-mono font-semibold"
                              style={{
                                color: norm !== null ? meta.color : "#64748B",
                              }}
                            >
                              {formatPlatformScore(key, entry.value)}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                            <div
                              className="h-full rounded-full transition-all duration-500"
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

                  {/* Divergence insight callout */}
                  <div className="rounded-xl border border-[#C084FC]/25 bg-[#C084FC]/8 px-3.5 py-2.5 text-xs leading-relaxed text-[#E9D5FF]">
                    <strong className="mr-1.5 text-[#D8B4FE]">雷达诊断：</strong>
                    {movie.metrics.divergenceInsight}
                  </div>
                </div>
              </div>

              {/* Curator editorial review */}
              <div className="rounded-2xl border border-[#E5A93C]/20 bg-[#E5A93C]/[0.05] p-4">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-[#F2C97D] uppercase">
                    ✦ 影探发掘笔记
                  </span>
                  <span className="text-[11px] text-[#A1A7B5]">
                    推荐场景：{movie.watchContext}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#EFEAE0]">
                  {movie.curatorNote}
                </p>
              </div>

              {/* Synopsis & Awards */}
              <div className="space-y-3 text-sm leading-relaxed text-[#B8BECB]">
                <div>
                  <h3 className="mb-1 text-xs font-semibold tracking-wider text-[#8D95A5] uppercase">
                    剧情简介
                  </h3>
                  <p>{movie.synopsis}</p>
                </div>

                {movie.awards.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {movie.awards.map((award) => {
                      const matchedFest = getFestivalForAwardText(award);
                      if (matchedFest && onSelectFestival) {
                        return (
                          <button
                            key={award}
                            type="button"
                            onClick={() => onSelectFestival(matchedFest.slug)}
                            title={`查看「${matchedFest.name}」全部荣誉影片`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E5A93C]/30 bg-[#19150C] px-2.5 py-1 text-xs text-[#F2C97D] transition-all hover:border-[#E5A93C]/70 hover:bg-[#261E0E]"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>{award}</span>
                            <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                          </button>
                        );
                      }
                      if (matchedFest) {
                        return (
                          <Link
                            key={award}
                            href={`/festivals/${matchedFest.slug}`}
                            onClick={onClose}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E5A93C]/30 bg-[#19150C] px-2.5 py-1 text-xs text-[#F2C97D] transition-all hover:border-[#E5A93C]/70 hover:bg-[#261E0E]"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>{award}</span>
                            <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                          </Link>
                        );
                      }
                      return (
                        <span
                          key={award}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5A93C]/25 bg-[#19150C] px-2.5 py-1 text-xs text-[#F2C97D]"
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
                      <span className="text-[11px] text-[#7E8696]">
                        收录于策展专题：
                      </span>
                      {relatedCols.map((col) => (
                        <Link
                          key={col.slug}
                          href={`/collections/${col.slug}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition-all hover:brightness-110"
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
                          <ExternalLink className="h-2.5 w-2.5 opacity-70" />
                        </Link>
                      ))}
                    </div>
                  );
                })()}
              </div>

              {/* Single Official Trailer Screening Stage */}
              <TrailerSection
                key={`trailer-${movie.id}-${autoPlayTrailer ? "auto" : "idle"}`}
                movie={movie}
                initialAutoPlay={autoPlayTrailer}
              />

              {/* Dedicated Director & Cast Interactive Cards */}
              <CastAndCrewSection
                movie={movie}
                onSelectPerson={onSelectPerson}
                filmCountMap={filmCountMap}
              />

              {/* External multi-platform links */}
              <div className="flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
                <span className="mr-1 text-xs text-[#697082]">全网直达：</span>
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
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#E6E2D8] transition-colors hover:border-white/25 hover:bg-white/10"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: link.color }}
                    />
                    {link.label}
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Similar recommendations */}
          {similarMovies.length > 0 && (
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="mb-3.5 text-sm font-semibold text-[#F5F2EB]">
                同频延伸发掘 · 看完这部也值得加入片单
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {similarMovies.map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    onClick={() => onSelectMovie(sim)}
                    className="group flex flex-col overflow-hidden rounded-xl border border-white/8 bg-[#121621] text-left transition-all hover:border-[#E5A93C]/45"
                  >
                    <div className="aspect-[2/3] w-full overflow-hidden">
                      <MoviePoster
                        title={sim.title}
                        originalTitle={sim.originalTitle}
                        director={sim.director}
                        year={sim.year}
                        region={sim.region}
                        posterUrl={sim.posterUrl}
                        palette={sim.palette}
                        motif={sim.motif}
                        showTopMeta={false}
                        variant="compact"
                        className="h-full w-full"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="line-clamp-1 text-xs font-semibold text-[#F5F2EB] group-hover:text-[#F2C97D]">
                        {sim.title}
                      </p>
                      <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#8D95A5]">
                        <span>{sim.year}</span>
                        <span className="text-[#E5A93C]">
                          综合 {sim.metrics.consensusScore.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
