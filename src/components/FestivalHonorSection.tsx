"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Award, CheckCircle2, MapPin } from "lucide-react";
import { RESOLVED_FESTIVALS } from "@/data/festivals";
import { FestivalLaurel } from "@/components/FestivalLaurel";
import { MovieCard } from "@/components/MovieCard";
import { EnrichedMovie, FestivalSlug, WatchlistEntry } from "@/types/movie";

interface FestivalHonorSectionProps {
  activeSlug: FestivalSlug;
  onChangeSlug: (slug: FestivalSlug) => void;
  watchlistEntries: Record<string, WatchlistEntry>;
  onSelectMovie: (movie: EnrichedMovie) => void;
  onToggleWatchlist: (movie: EnrichedMovie) => void;
}

export function FestivalHonorSection({
  activeSlug,
  onChangeSlug,
  watchlistEntries,
  onSelectMovie,
  onToggleWatchlist,
}: FestivalHonorSectionProps) {
  const activeFestival =
    RESOLVED_FESTIVALS.find((f) => f.slug === activeSlug) ??
    RESOLVED_FESTIVALS[0];

  const activeWatched = activeFestival.films.filter(
    (f) => watchlistEntries[f.movie.id]?.status === "watched"
  ).length;

  return (
    <div className="space-y-6 animate-cinema-in">
      {/* 6 Festival Laurel Cards Selector Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {RESOLVED_FESTIVALS.map((fest) => {
          const isActive = fest.slug === activeFestival.slug;
          const watched = fest.films.filter(
            (f) => watchlistEntries[f.movie.id]?.status === "watched"
          ).length;

          return (
            <button
              key={fest.slug}
              type="button"
              onClick={() => onChangeSlug(fest.slug)}
              className={`group relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border p-3.5 text-center transition-all duration-300 ${
                isActive
                  ? "bg-[#151925] shadow-xl"
                  : "border-white/8 bg-[#0E1119] hover:border-white/20 hover:bg-[#131723]"
              }`}
              style={{
                borderColor: isActive ? `${fest.accentColor}75` : undefined,
                boxShadow: isActive
                  ? `0 14px 40px -16px ${fest.glowColor}`
                  : undefined,
              }}
            >
              <FestivalLaurel
                title={fest.name.replace("国际电影节", "").replace("影史殿堂与权威百大", "影史百大")}
                subtitle={`${fest.stats.count} 部佳作`}
                year={fest.foundedYear}
                accentColor={isActive ? fest.accentColor : "#94A3B8"}
                size="sm"
              />
              <div className="mt-2 flex w-full items-center justify-between border-t border-white/6 pt-2 text-[10px]">
                <span className="truncate text-[#8D95A5]">
                  均分{" "}
                  <strong style={{ color: fest.accentColor }}>
                    {fest.stats.avgConsensus.toFixed(1)}
                  </strong>
                </span>
                <span className="font-mono text-[#7E8696]">
                  {watched}/{fest.stats.count}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Festival Editorial Banner */}
      <div
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0F131D] p-5 sm:p-7"
        style={{
          boxShadow: `0 24px 80px -30px ${activeFestival.glowColor}`,
        }}
      >
        <div
          className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full opacity-50 blur-3xl"
          style={{ backgroundColor: activeFestival.glowColor }}
        />

        <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <FestivalLaurel
              title={activeFestival.name
                .replace("国际电影节", "")
                .replace("影史殿堂与权威百大", "影史殿堂")}
              subtitle={activeFestival.topPrize.split("·")[0].trim()}
              year={activeFestival.foundedYear}
              accentColor={activeFestival.accentColor}
              size="lg"
              className="shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-medium"
                  style={{
                    borderColor: `${activeFestival.accentColor}45`,
                    backgroundColor: `${activeFestival.accentColor}15`,
                    color: activeFestival.accentColor,
                  }}
                >
                  <Award className="h-3 w-3" />
                  {activeFestival.topPrize}
                </span>
                <span className="inline-flex items-center gap-1 text-[#8D95A5]">
                  <MapPin className="h-3 w-3" />
                  {activeFestival.location}
                </span>
              </div>

              <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#F7F4ED] sm:text-3xl">
                {activeFestival.name}
                <span className="ml-2.5 font-editorial text-sm font-normal italic text-[#8D95A5]">
                  {activeFestival.englishName}
                </span>
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#B6BCC9] sm:text-sm">
                {activeFestival.description}
              </p>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between gap-4 border-t border-white/8 pt-4 md:flex-col md:items-end md:border-t-0 md:pt-0">
            <div className="flex items-center gap-4 text-right">
              <div>
                <div className="text-[11px] text-[#7E8696]">已刷进度</div>
                <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-base font-bold text-[#F5F2EB]">
                  <CheckCircle2
                    className="h-4 w-4"
                    style={{ color: activeFestival.accentColor }}
                  />
                  {activeWatched} / {activeFestival.stats.count}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#7E8696]">平均综合分</div>
                <div
                  className="mt-0.5 font-mono text-base font-bold"
                  style={{ color: activeFestival.accentColor }}
                >
                  {activeFestival.stats.avgConsensus.toFixed(1)}
                </div>
              </div>
            </div>

            <Link
              href={`/festivals/${activeFestival.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-[#F5F2EB] transition-all hover:border-[#E5A93C]/50 hover:bg-[#E5A93C]/15 hover:text-[#F5D082]"
            >
              独立荣誉档案页
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Festival Laureate Films Grid with Exact Award Ribbon */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {activeFestival.films.map(({ movie, matchedAwards }) => (
          <div key={movie.id} className="flex flex-col gap-2">
            <MovieCard
              movie={movie}
              watchlistEntry={watchlistEntries[movie.id]}
              onSelect={onSelectMovie}
              onToggleWatchlist={onToggleWatchlist}
            />
            <div
              className="flex items-center gap-1.5 truncate rounded-xl border px-2.5 py-1.5 text-[11px]"
              style={{
                borderColor: `${activeFestival.accentColor}30`,
                backgroundColor: `${activeFestival.accentColor}0e`,
                color: activeFestival.accentColor,
              }}
              title={matchedAwards.join(" · ")}
            >
              <Award className="h-3 w-3 shrink-0" />
              <span className="truncate">{matchedAwards[0]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
