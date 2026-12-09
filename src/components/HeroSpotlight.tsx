"use client";

import React from "react";
import {
  Bookmark,
  BookmarkCheck,
  ChevronRight,
  Dices,
  Film,
  Flame,
  Play,
  Radar,
  Sparkles,
} from "lucide-react";
import { MoviePoster } from "@/components/MoviePoster";
import { ScoreRadarChart } from "@/components/ScoreRadarChart";
import { parseDirectorNames } from "@/lib/people";
import { EnrichedMovie } from "@/types/movie";

interface HeroSpotlightProps {
  featuredMovies: EnrichedMovie[];
  activeIndex: number;
  onChangeIndex: (idx: number) => void;
  onSelectMovie: (movie: EnrichedMovie) => void;
  onPlayTrailer?: (movie: EnrichedMovie) => void;
  onSelectDirector?: (name: string) => void;
  onBlindBox: () => void;
  isInWatchlist: boolean;
  onToggleWatchlist: (movie: EnrichedMovie) => void;
}

export function HeroSpotlight({
  featuredMovies,
  activeIndex,
  onChangeIndex,
  onSelectMovie,
  onPlayTrailer,
  onSelectDirector,
  onBlindBox,
  isInWatchlist,
  onToggleWatchlist,
}: HeroSpotlightProps) {
  const movie = featuredMovies[activeIndex] ?? featuredMovies[0];
  if (!movie) return null;

  const backdropSrc = movie.backdropUrl || movie.posterUrl;
  const isWideBackdrop = Boolean(movie.backdropUrl);

  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0B0D14] transition-all duration-700"
      style={{
        boxShadow: `0 36px 110px -28px ${movie.palette.glow}`,
      }}
    >
      {/* Full-bleed atmospheric theatrical backdrop from real poster or TMDB still */}
      {backdropSrc && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={backdropSrc}
            src={backdropSrc}
            alt=""
            aria-hidden="true"
            className={`h-full w-full object-cover object-center transition-all duration-700 ${
              isWideBackdrop
                ? "scale-105 opacity-40"
                : "scale-125 opacity-45 blur-2xl saturate-150"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090C]/95 via-[#08090C]/78 to-[#08090C]/88" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-[#08090C]/65" />
        </div>
      )}

      {/* Ambient film color-grade glow */}
      <div
        className="pointer-events-none absolute -inset-16 opacity-65 blur-3xl transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 20% 35%, ${movie.palette.glow} 0%, transparent 54%), radial-gradient(circle at 82% 72%, rgba(229, 169, 60, 0.16) 0%, transparent 48%)`,
        }}
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
        {/* Left: Framed Theatrical Poster */}
        <div className="mx-auto w-full max-w-[235px] lg:col-span-3 lg:max-w-none">
          <button
            type="button"
            onClick={() => onSelectMovie(movie)}
            className="group relative block aspect-[2/3] w-full overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E5A93C]/55 focus:outline-none focus:ring-2 focus:ring-[#E5A93C]/60"
          >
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
          </button>
        </div>

        {/* Middle: Editorial Pitch */}
        <div className="lg:col-span-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A93C]/35 bg-[#E5A93C]/12 px-3 py-1 text-[11px] font-medium tracking-wider text-[#F5D082] uppercase">
              <Film className="h-3 w-3" />
              编辑部今日雷达推荐
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-2.5 py-1 font-mono text-[11px] text-[#2DD4BF]">
              <Sparkles className="h-3 w-3" />
              遗珠指数 {movie.metrics.hiddenGemScore}
            </span>
            {movie.metrics.divergenceLevel === "polarizing" && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#C084FC]/30 bg-[#C084FC]/10 px-2.5 py-1 text-[11px] text-[#D8B4FE]">
                <Flame className="h-3 w-3" />
                高分歧口碑片
              </span>
            )}
          </div>

          <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[#F7F4ED] sm:text-4xl lg:text-[42px] lg:leading-[1.14]">
            {movie.title}
          </h1>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 font-editorial text-sm italic text-[#A1A7B5] sm:text-base">
            <span>{movie.originalTitle}</span>
            <span>·</span>
            <span>{movie.year}</span>
            <span>·</span>
            {parseDirectorNames(movie.director).map((dirName, idx, arr) => (
              <React.Fragment key={dirName}>
                {onSelectDirector ? (
                  <button
                    type="button"
                    onClick={() => onSelectDirector(dirName)}
                    className="not-italic font-sans text-sm font-medium text-[#F2C97D] underline-offset-4 hover:underline"
                  >
                    {dirName}
                  </button>
                ) : (
                  <span>{dirName}</span>
                )}
                {idx < arr.length - 1 && <span>/</span>}
              </React.Fragment>
            ))}
            <span>·</span>
            <span>{movie.runtime} 分钟</span>
          </p>

          <p className="mt-4 border-l-2 border-[#E5A93C]/70 pl-3.5 text-sm leading-relaxed text-[#E6DFD2] sm:text-[15px]">
            {movie.curatorNote}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-white/[0.06] px-2.5 py-1 text-xs text-[#CBD5E1]">
              观影场景：{movie.watchContext}
            </span>
            {movie.awards[0] && (
              <span className="rounded-lg bg-[#E5A93C]/10 px-2.5 py-1 text-xs text-[#F2C97D]">
                ★ {movie.awards[0]}
              </span>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectMovie(movie)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#E5A93C] px-4 py-2.5 text-[13px] font-semibold text-[#0B0C0E] shadow-lg shadow-[#E5A93C]/20 transition-all hover:bg-[#F1BC59] active:scale-[0.98]"
            >
              <Radar className="h-4 w-4" />
              雷达与详情
              <ChevronRight className="h-4 w-4" />
            </button>

            {movie.trailer && onPlayTrailer && (
              <button
                type="button"
                onClick={() => onPlayTrailer(movie)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/18 bg-white/[0.06] px-3.5 py-2.5 text-[13px] font-medium text-[#F7F4ED] transition-all hover:border-[#E5A93C]/50 hover:bg-white/[0.12] active:scale-[0.98]"
              >
                <Play className="h-3.5 w-3.5 fill-current text-[#E5A93C]" />
                播放预告
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleWatchlist(movie)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-[13px] font-medium transition-all ${
                isInWatchlist
                  ? "border-[#E5A93C]/50 bg-[#E5A93C]/15 text-[#F5D082]"
                  : "border-white/15 bg-white/[0.04] text-[#E6E2D8] hover:border-white/25 hover:bg-white/[0.08]"
              }`}
            >
              {isInWatchlist ? (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  已在片单
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" />
                  加入想看
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onBlindBox}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-3.5 py-2.5 text-[13px] font-medium text-[#5EEAD4] transition-all hover:bg-[#2DD4BF]/20 active:scale-[0.98]"
            >
              <Dices className="h-4 w-4" />
              盲盒抽片
            </button>
          </div>
        </div>

        {/* Right: Embedded Five-Platform Mini Radar Card */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#090B10]/80 p-5 backdrop-blur-md lg:col-span-3">
          <div className="mb-1 flex w-full items-center justify-between text-xs">
            <span className="text-[#8D95A5]">全网综合共识</span>
            <span className="font-mono text-lg font-bold text-[#E5A93C]">
              {movie.metrics.consensusScore.toFixed(1)}
              <span className="ml-0.5 text-[11px] font-normal text-[#8D95A5]">
                /10
              </span>
            </span>
          </div>

          <ScoreRadarChart
            ratings={movie.ratings}
            normalizedRatings={movie.metrics.normalizedRatings}
            size={190}
            compact
            accentColor={movie.palette.accent}
          />

          <p className="mt-1 text-center text-[11px] leading-relaxed text-[#A1A7B5]">
            {movie.metrics.divergenceInsight}
          </p>
        </div>
      </div>

      {/* Bottom spotlight selector with mini theatrical poster thumbnails */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/45 px-6 py-3 backdrop-blur-md sm:px-8">
        <span className="text-[11px] tracking-wider text-[#8D95A5] uppercase">
          Curated Spotlight · 今日严选片单
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {featuredMovies.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                className={`inline-flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition-all ${
                  active
                    ? "border-[#E5A93C]/70 bg-[#E5A93C]/18 font-semibold text-[#F7E5B7] shadow-md shadow-[#E5A93C]/15"
                    : "border-white/10 bg-white/[0.04] text-[#A1A7B5] hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {item.posterUrl && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={item.posterUrl}
                    alt=""
                    className="h-6 w-4 rounded object-cover"
                  />
                )}
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
