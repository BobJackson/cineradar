"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Award,
  BookmarkPlus,
  CheckCircle2,
  MapPin,
  Radar,
} from "lucide-react";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { RESOLVED_FESTIVALS, ResolvedFestival } from "@/data/festivals";
import { FestivalLaurel } from "@/components/FestivalLaurel";
import { MovieCard } from "@/components/MovieCard";
import { MovieDetailModal } from "@/components/MovieDetailModal";
import { useWatchlist } from "@/hooks/useWatchlist";
import { getPersonFilmCountMap } from "@/lib/people";
import { getSimilarMovies } from "@/lib/scoring";
import { EnrichedMovie } from "@/types/movie";

interface FestivalDetailClientProps {
  festival: ResolvedFestival;
}

const FILM_COUNT_MAP = getPersonFilmCountMap(CURATED_MOVIES);

export function FestivalDetailClient({ festival }: FestivalDetailClientProps) {
  const router = useRouter();
  const watchlist = useWatchlist();
  const [selectedMovie, setSelectedMovie] = useState<EnrichedMovie | null>(null);
  const [batchFeedback, setBatchFeedback] = useState<string | null>(null);

  const watchedCount = festival.films.filter(
    (item) => watchlist.entries[item.movie.id]?.status === "watched"
  ).length;
  const totalCount = festival.stats.count;
  const progressPct =
    totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0;

  const similarMovies = useMemo(() => {
    if (!selectedMovie) return [];
    return getSimilarMovies(selectedMovie, CURATED_MOVIES, 4);
  }, [selectedMovie]);

  const handleAddUnseen = () => {
    let added = 0;
    for (const { movie } of festival.films) {
      if (!watchlist.entries[movie.id]) {
        watchlist.upsertEntry(movie, { status: "want" });
        added++;
      }
    }
    setBatchFeedback(
      added > 0
        ? `已将 ${added} 部未收藏的${festival.name}佳作加入想看清单`
        : `该电影节收录影片已全部在你的片单中`
    );
    setTimeout(() => setBatchFeedback(null), 3500);
  };

  const leadPoster = festival.films[0]?.movie.posterUrl ?? null;

  return (
    <div className="relative min-h-screen pb-24">
      {leadPoster && (
        <div className="pointer-events-none fixed inset-x-0 top-0 h-[460px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={leadPoster}
            alt=""
            aria-hidden="true"
            className="h-full w-full scale-125 object-cover opacity-28 blur-3xl saturate-150"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08090C]/50 via-[#08090C]/82 to-[#08090C]" />
        </div>
      )}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[400px] opacity-50 blur-3xl"
        style={{
          background: `radial-gradient(circle at 22% 18%, ${festival.glowColor} 0%, transparent 62%)`,
        }}
      />

      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#08090C]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href={`/?tab=festivals&festival=${festival.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E6E2D8] transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回电影节荣誉墙
          </Link>

          <Link href="/" className="flex items-center gap-1.5 text-xs">
            <Radar className="h-4 w-4 text-[#E5A93C]" />
            <span className="font-editorial font-semibold text-[#F5F2EB]">
              影探雷达 · CineRadar
            </span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl space-y-8 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Quick Festival Switcher Pills */}
        <nav aria-label="电影节切换" className="flex flex-wrap items-center gap-2">
          {RESOLVED_FESTIVALS.map((f) => {
            const active = f.slug === festival.slug;
            return (
              <Link
                key={f.slug}
                href={`/festivals/${f.slug}`}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "bg-[#E5A93C] text-[#090A0D] border-[#E5A93C]"
                    : "border-white/10 bg-white/[0.04] text-[#A1A7B5] hover:border-white/25 hover:text-white"
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                <span>{f.name}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? "text-black/70" : "text-[#7E8696]"
                  }`}
                >
                  {f.stats.count}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Festival Hero */}
        <section
          className="overflow-hidden rounded-3xl border border-white/12 bg-[#0D1018]/92 p-6 backdrop-blur-xl sm:p-8"
          style={{
            boxShadow: `0 30px 90px -28px ${festival.glowColor}`,
          }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <FestivalLaurel
                title={festival.name
                  .replace("国际电影节", "")
                  .replace("影史殿堂与权威百大", "影史殿堂")}
                subtitle={festival.topPrize.split("·")[0].trim()}
                year={festival.foundedYear}
                accentColor={festival.accentColor}
                size="lg"
                className="shrink-0"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-medium"
                    style={{
                      borderColor: `${festival.accentColor}45`,
                      backgroundColor: `${festival.accentColor}15`,
                      color: festival.accentColor,
                    }}
                  >
                    <Award className="h-3 w-3" />
                    {festival.topPrize}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#9BA2B2]">
                    <MapPin className="h-3.5 w-3.5" />
                    {festival.location} · 始于 {festival.foundedYear}
                  </span>
                </div>

                <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#F7F4ED] sm:text-4xl">
                  {festival.name}
                </h1>
                <p className="mt-0.5 font-editorial text-sm italic text-[#8D95A5]">
                  {festival.englishName}
                </p>
                <p className="mt-3 max-w-2xl text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                  {festival.description}
                </p>
              </div>
            </div>

            {/* Stats & Action */}
            <div className="flex flex-col gap-3 md:w-[300px] md:shrink-0">
              <div className="rounded-2xl border border-white/10 bg-[#121622] p-4">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-[#CBD5E1]">
                    <CheckCircle2
                      className="h-3.5 w-3.5"
                      style={{ color: festival.accentColor }}
                    />
                    荣誉片单已刷进度
                  </span>
                  <span className="font-mono font-semibold text-[#F5F2EB]">
                    {watchedCount} / {totalCount} ({progressPct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: festival.accentColor,
                    }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2.5 text-xs text-[#8D95A5]">
                  <span>
                    平均综合{" "}
                    <strong
                      className="font-mono"
                      style={{ color: festival.accentColor }}
                    >
                      {festival.stats.avgConsensus.toFixed(1)}
                    </strong>
                  </span>
                  <span>
                    平均遗珠{" "}
                    <strong className="font-mono text-[#2DD4BF]">
                      {festival.stats.avgHiddenGem}
                    </strong>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddUnseen}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E5A93C] px-4 py-2.5 text-xs font-semibold text-[#0A0B0E] transition-all hover:bg-[#F2BE5C]"
              >
                <BookmarkPlus className="h-4 w-4" />
                将未收藏荣誉片一键加入想看
              </button>
              {batchFeedback && (
                <p className="text-center text-[11px] text-[#5EEAD4]">
                  {batchFeedback}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Laureate Movies Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/8 pb-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#F7F4ED]">
              荣誉收录影片（{festival.stats.count} 部）
            </h2>
            <span className="text-xs text-[#7E8696]">
              按五平台全网综合分排序 · 点击展开雷达与预告片
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {festival.films.map(({ movie, matchedAwards }) => (
              <div key={movie.id} className="flex flex-col gap-2">
                <MovieCard
                  movie={movie}
                  watchlistEntry={watchlist.entries[movie.id]}
                  onSelect={(m) => setSelectedMovie(m)}
                  onToggleWatchlist={watchlist.toggleWant}
                />
                <div
                  className="flex items-center gap-1.5 truncate rounded-xl border px-2.5 py-1.5 text-[11px]"
                  style={{
                    borderColor: `${festival.accentColor}30`,
                    backgroundColor: `${festival.accentColor}10`,
                    color: festival.accentColor,
                  }}
                  title={matchedAwards.join(" · ")}
                >
                  <Award className="h-3 w-3 shrink-0" />
                  <span className="truncate">{matchedAwards[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <MovieDetailModal
        movie={selectedMovie}
        similarMovies={similarMovies}
        watchlistEntry={
          selectedMovie ? watchlist.entries[selectedMovie.id] : undefined
        }
        filmCountMap={FILM_COUNT_MAP}
        onClose={() => setSelectedMovie(null)}
        onSelectMovie={(m) => setSelectedMovie(m)}
        onSelectPerson={(name, role) => {
          setSelectedMovie(null);
          router.push(`/person/${encodeURIComponent(name)}?role=${role}`);
        }}
        onUpsertWatchlist={watchlist.upsertEntry}
        onRemoveWatchlist={watchlist.removeEntry}
      />
    </div>
  );
}
