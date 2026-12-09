"use client";

import React from "react";
import {
  Award,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Flame,
  Sparkles,
} from "lucide-react";
import { MoviePoster } from "@/components/MoviePoster";
import { formatPlatformScore, PLATFORM_META } from "@/lib/scoring";
import { DiscoveryBadge, EnrichedMovie, WatchlistEntry } from "@/types/movie";

interface MovieCardProps {
  movie: EnrichedMovie;
  watchlistEntry?: WatchlistEntry;
  onSelect: (movie: EnrichedMovie) => void;
  onToggleWatchlist: (movie: EnrichedMovie) => void;
  rank?: number;
}

const BADGE_STYLE: Record<
  DiscoveryBadge,
  { label: string; className: string; icon: React.ReactNode }
> = {
  "hidden-gem": {
    label: "冷门遗珠",
    className: "border-[#2DD4BF]/40 bg-[#081A18]/90 text-[#5EEAD4]",
    icon: <Sparkles className="h-3 w-3" />,
  },
  polarizing: {
    label: "口碑分歧",
    className: "border-[#C084FC]/45 bg-[#1B1026]/90 text-[#E9D5FF]",
    icon: <Flame className="h-3 w-3" />,
  },
  consensus: {
    label: "全网共识",
    className: "border-[#E5A93C]/45 bg-[#1F1708]/90 text-[#F5D082]",
    icon: <Award className="h-3 w-3" />,
  },
  "critic-darling": {
    label: "影评盛赞",
    className: "border-[#38BDF8]/40 bg-[#081724]/90 text-[#7DD3FC]",
    icon: <Award className="h-3 w-3" />,
  },
};

export function MovieCard({
  movie,
  watchlistEntry,
  onSelect,
  onToggleWatchlist,
  rank,
}: MovieCardProps) {
  const badge = BADGE_STYLE[movie.metrics.primaryBadge];

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#11141C] transition-all duration-300 hover:-translate-y-1 hover:border-[#E5A93C]/40 hover:shadow-2xl hover:shadow-black/60"
    >
      {/* Poster area */}
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(movie)}
          className="block h-full w-full text-left focus:outline-none"
          aria-label={`查看《${movie.title}》详情`}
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
            showTopMeta={false}
            reserveBottomRight
            className="h-full w-full"
          />
        </button>

        {/* Top-left rank & primary discovery badge */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5">
          {rank !== undefined && (
            <span className="flex h-6 min-w-6 items-center justify-center rounded-lg bg-[#E5A93C] px-1.5 font-mono text-xs font-bold text-[#090A0D] shadow-md">
              #{rank}
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-medium backdrop-blur-md ${badge.className}`}
          >
            {badge.icon}
            {badge.label}
          </span>
        </div>

        {/* Top-right quick bookmark button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist(movie);
          }}
          title={
            watchlistEntry?.status === "watched"
              ? "已看过（点击调整）"
              : watchlistEntry
                ? "移出想看清单"
                : "加入想看清单"
          }
          className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-xl border backdrop-blur-md transition-all ${
            watchlistEntry?.status === "watched"
              ? "border-[#2CB67D]/50 bg-[#0B2218]/90 text-[#4ADE80]"
              : watchlistEntry
                ? "border-[#E5A93C]/50 bg-[#241B0A]/90 text-[#E5A93C]"
                : "border-white/15 bg-black/55 text-white/75 hover:border-white/30 hover:bg-black/80 hover:text-white"
          }`}
        >
          {watchlistEntry?.status === "watched" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : watchlistEntry ? (
            <BookmarkCheck className="h-4 w-4" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </button>

        {/* Bottom-left subtle tagline peek on hover */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5">
          <p className="line-clamp-2 max-w-[68%] text-[11px] leading-snug text-white/90 opacity-0 drop-shadow transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
            {movie.tagline}
          </p>
          {/* Bottom-right consensus score floating pill */}
          <div className="ml-auto flex shrink-0 items-baseline gap-0.5 rounded-xl border border-white/15 bg-[#090B10]/90 px-2.5 py-1 backdrop-blur-md shadow-lg">
            <span className="font-mono text-sm font-bold text-[#E5A93C]">
              {movie.metrics.consensusScore.toFixed(1)}
            </span>
            <span className="text-[9px] text-[#8D95A5]">综合</span>
          </div>
        </div>
      </div>

      {/* Info & multi-platform score strip */}
      <button
        type="button"
        onClick={() => onSelect(movie)}
        className="flex flex-1 flex-col justify-between p-3.5 text-left focus:outline-none"
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-[15px] font-semibold text-[#F5F2EB] transition-colors group-hover:text-[#F2C97D]">
              {movie.title}
            </h3>
            <span className="shrink-0 font-mono text-[11px] text-[#7E8696]">
              {movie.year}
            </span>
          </div>

          <p className="mt-0.5 line-clamp-1 text-xs text-[#8D95A5]">
            {movie.director} · {movie.genres.slice(0, 2).join(" / ")}
          </p>

          {/* Compact Multi-Platform Score Strip */}
          <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl border border-white/6 bg-[#0B0D13] p-1.5">
            {(["douban", "imdb", "rottenTomatoes", "metacritic"] as const).map(
              (key) => {
                const val = movie.ratings[key].value;
                const meta = PLATFORM_META[key];
                return (
                  <div key={key} className="flex flex-col items-center">
                    <span className="text-[9px] text-[#6F7788]">
                      {meta.shortLabel}
                    </span>
                    <span
                      className="font-mono text-[11px] font-semibold"
                      style={{ color: val ? meta.color : "#475569" }}
                    >
                      {formatPlatformScore(key, val)}
                    </span>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Footer analytics bar */}
        <div className="mt-3 flex items-center justify-between border-t border-white/6 pt-2.5 text-[11px]">
          <span className="font-mono text-[#7E8696]">
            遗珠{" "}
            <strong className="text-[#2DD4BF]">
              {movie.metrics.hiddenGemScore}
            </strong>
          </span>
          <span className="font-mono text-[#7E8696]">
            分歧 σ{" "}
            <strong
              className={
                movie.metrics.divergenceLevel === "polarizing"
                  ? "text-[#D8B4FE]"
                  : "text-[#CBD5E1]"
              }
            >
              {movie.metrics.divergenceIndex.toFixed(2)}
            </strong>
          </span>
        </div>
      </button>
    </article>
  );
}
