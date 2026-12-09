"use client";

import React from "react";
import { ArrowUpRight, Flame, Scale } from "lucide-react";
import { MoviePoster } from "@/components/MoviePoster";
import { formatPlatformScore } from "@/lib/scoring";
import { EnrichedMovie } from "@/types/movie";

interface PolarizingClashCardProps {
  movie: EnrichedMovie;
  onSelect: (movie: EnrichedMovie) => void;
}

export function PolarizingClashCard({
  movie,
  onSelect,
}: PolarizingClashCardProps) {
  const { metrics, ratings } = movie;
  const doubanNorm = metrics.normalizedRatings.douban;
  const imdbNorm = metrics.normalizedRatings.imdb;
  const criticAvg = [
    metrics.normalizedRatings.rottenTomatoes,
    metrics.normalizedRatings.metacritic,
  ].filter((v): v is number => v !== null);
  const audienceAvg = [
    metrics.normalizedRatings.douban,
    metrics.normalizedRatings.imdb,
    metrics.normalizedRatings.tmdb,
  ].filter((v): v is number => v !== null);

  const criticScore =
    criticAvg.length > 0
      ? Math.round(criticAvg.reduce((a, b) => a + b, 0) / criticAvg.length)
      : null;
  const audienceScore =
    audienceAvg.length > 0
      ? Math.round(audienceAvg.reduce((a, b) => a + b, 0) / audienceAvg.length)
      : null;

  return (
    <div
      onClick={() => onSelect(movie)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(movie);
        }
      }}
      className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#10131B] p-4 transition-all hover:border-[#C084FC]/45 hover:bg-[#141824] sm:flex-row sm:p-5 cursor-pointer"
    >
      {/* Thumbnail poster */}
      <div className="h-36 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-40 sm:w-28">
        <MoviePoster
          title={movie.title}
          originalTitle={movie.originalTitle}
          director={movie.director}
          year={movie.year}
          region={movie.region}
          posterUrl={movie.posterUrl}
          palette={movie.palette}
          motif={movie.motif}
          variant="compact"
          className="h-full w-full"
        />
      </div>

      {/* Clash breakdown */}
      <div className="flex flex-1 flex-col justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-[#F5F2EB] group-hover:text-[#E9D5FF]">
                {movie.title}
              </h3>
              <span className="font-mono text-xs text-[#7E8696]">
                {movie.year} · {movie.director}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#C084FC]/35 bg-[#C084FC]/12 px-2.5 py-0.5 font-mono text-xs text-[#E9D5FF]">
              <Flame className="h-3 w-3" />
              分歧度 σ {metrics.divergenceIndex.toFixed(2)}
            </span>
          </div>

          <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
            {metrics.divergenceInsight}
          </p>
        </div>

        {/* Visual Tug-of-war bars */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* East vs West */}
          <div className="rounded-xl border border-white/8 bg-[#0A0C12] p-3">
            <div className="mb-2 flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1 text-[#A1A7B5]">
                <Scale className="h-3 w-3 text-[#2CB67D]" />
                东西方观众对比
              </span>
              {metrics.eastWestGap !== null && (
                <span
                  className={`font-mono font-semibold ${
                    metrics.eastWestGap >= 0 ? "text-[#2CB67D]" : "text-[#F5C518]"
                  }`}
                >
                  {metrics.eastWestGap >= 0
                    ? `豆瓣 +${metrics.eastWestGap.toFixed(1)}`
                    : `IMDb +${Math.abs(metrics.eastWestGap).toFixed(1)}`}
                </span>
              )}
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10 text-[#2CB67D]">豆瓣</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-[#2CB67D]"
                    style={{ width: `${doubanNorm ?? 0}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-[#F5F2EB]">
                  {formatPlatformScore("douban", ratings.douban.value)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10 text-[#F5C518]">IMDb</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-[#F5C518]"
                    style={{ width: `${imdbNorm ?? 0}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-[#F5F2EB]">
                  {formatPlatformScore("imdb", ratings.imdb.value)}
                </span>
              </div>
            </div>
          </div>

          {/* Critics vs Mass Audience */}
          <div className="rounded-xl border border-white/8 bg-[#0A0C12] p-3">
            <div className="mb-2 flex items-center justify-between text-[11px]">
              <span className="text-[#A1A7B5]">影评人 vs 大众均分</span>
              {metrics.criticAudienceGap !== null && (
                <span
                  className={`font-mono font-semibold ${
                    metrics.criticAudienceGap >= 0
                      ? "text-[#E84A43]"
                      : "text-[#38BDF8]"
                  }`}
                >
                  {metrics.criticAudienceGap >= 0
                    ? `影评 +${metrics.criticAudienceGap.toFixed(1)}`
                    : `大众 +${Math.abs(metrics.criticAudienceGap).toFixed(1)}`}
                </span>
              )}
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10 text-[#E84A43]">影评</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-[#E84A43]"
                    style={{ width: `${criticScore ?? 0}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-[#F5F2EB]">
                  {criticScore ?? "—"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-10 text-[#38BDF8]">大众</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-[#38BDF8]"
                    style={{ width: `${audienceScore ?? 0}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-[#F5F2EB]">
                  {audienceScore ?? "—"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#8D95A5]">
          <span className="line-clamp-1">{movie.curatorNote}</span>
          <span className="ml-3 inline-flex shrink-0 items-center gap-0.5 text-[#E5A93C] group-hover:translate-x-0.5 transition-transform">
            查看雷达
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
