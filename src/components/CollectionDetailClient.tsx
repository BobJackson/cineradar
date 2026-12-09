"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  Film,
  Play,
  Radar,
  Sparkles,
} from "lucide-react";
import { RESOLVED_COLLECTIONS, ResolvedCollection } from "@/data/collections";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { CuratedCollectionCard } from "@/components/CuratedCollectionCard";
import { MovieDetailModal } from "@/components/MovieDetailModal";
import { MoviePoster } from "@/components/MoviePoster";
import { useWatchlist } from "@/hooks/useWatchlist";
import { getPersonFilmCountMap, parseDirectorNames } from "@/lib/people";
import {
  formatPlatformScore,
  getSimilarMovies,
  PLATFORM_META,
} from "@/lib/scoring";
import { EnrichedMovie } from "@/types/movie";

interface CollectionDetailClientProps {
  collection: ResolvedCollection;
}

const FILM_COUNT_MAP = getPersonFilmCountMap(CURATED_MOVIES);

export function CollectionDetailClient({
  collection,
}: CollectionDetailClientProps) {
  const router = useRouter();
  const watchlist = useWatchlist();

  const [selectedMovie, setSelectedMovie] = useState<EnrichedMovie | null>(null);
  const [autoPlayTrailer, setAutoPlayTrailer] = useState(false);
  const [batchFeedback, setBatchFeedback] = useState<string | null>(null);

  const watchedCount = collection.movies.filter(
    (item) => watchlist.entries[item.movie.id]?.status === "watched"
  ).length;
  const totalCount = collection.stats.count;
  const progressPct =
    totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0;

  const otherCollections = useMemo(
    () =>
      RESOLVED_COLLECTIONS.filter((c) => c.slug !== collection.slug).slice(
        0,
        3
      ),
    [collection.slug]
  );

  const similarMovies = useMemo(() => {
    if (!selectedMovie) return [];
    return getSimilarMovies(selectedMovie, CURATED_MOVIES, 4);
  }, [selectedMovie]);

  const handleAddAllWant = () => {
    let added = 0;
    for (const { movie } of collection.movies) {
      if (!watchlist.entries[movie.id]) {
        watchlist.upsertEntry(movie, { status: "want" });
        added++;
      }
    }
    setBatchFeedback(
      added > 0
        ? `已将本专题未收藏的 ${added} 部影片全部加入「想看清单」`
        : "本专题全部影片均已在你的片单中"
    );
    setTimeout(() => setBatchFeedback(null), 3500);
  };

  const leadPoster = collection.movies[0]?.movie.posterUrl ?? null;

  return (
    <div className="relative min-h-screen pb-24">
      {/* Full-bleed editorial backdrop */}
      {leadPoster && (
        <div className="pointer-events-none fixed inset-x-0 top-0 h-[480px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={leadPoster}
            alt=""
            aria-hidden="true"
            className="h-full w-full scale-125 object-cover opacity-30 blur-3xl saturate-150"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08090C]/50 via-[#08090C]/82 to-[#08090C]" />
        </div>
      )}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] opacity-55 blur-3xl"
        style={{
          background: `radial-gradient(circle at 22% 18%, ${collection.glowColor} 0%, transparent 62%)`,
        }}
      />

      {/* Sticky Topbar */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#08090C]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            href="/?tab=collections"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E6E2D8] transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回策展专题大厅
          </Link>

          <Link href="/" className="flex items-center gap-1.5 text-xs">
            <Radar className="h-4 w-4 text-[#E5A93C]" />
            <span className="font-editorial font-semibold text-[#F5F2EB]">
              影探雷达 · CineRadar
            </span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl space-y-10 px-4 pt-8 sm:px-6">
        {/* Editorial Magazine Hero */}
        <section
          className="overflow-hidden rounded-3xl border border-white/12 bg-[#0D1018]/92 p-6 backdrop-blur-xl sm:p-8 lg:p-10"
          style={{
            boxShadow: `0 32px 100px -30px ${collection.glowColor}`,
          }}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Editorial Text */}
            <div className="lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase"
                  style={{
                    borderColor: `${collection.accentColor}55`,
                    backgroundColor: `${collection.accentColor}1a`,
                    color: collection.accentColor,
                  }}
                >
                  {collection.issueNumber} · 影探策展专题
                </span>
                {collection.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#B6BCC9]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <p className="font-editorial text-sm italic text-[#A1A7B5]">
                {collection.englishTitle}
              </p>
              <h1 className="mt-1 font-editorial text-3xl font-semibold leading-tight text-[#F7F4ED] sm:text-4xl lg:text-[42px]">
                {collection.title}
              </h1>

              <p className="mt-4 border-l-2 pl-4 text-sm leading-relaxed text-[#E6DFD2] sm:text-[15px]" style={{ borderColor: collection.accentColor }}>
                {collection.editorialIntro}
              </p>

              {/* Progress + Batch CTA */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div className="min-w-[220px] flex-1 max-w-xs rounded-2xl border border-white/10 bg-black/35 px-4 py-3">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#CBD5E1]">
                      <CheckCircle2
                        className="h-3.5 w-3.5"
                        style={{ color: collection.accentColor }}
                      />
                      本专题集邮进度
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
                        backgroundColor: collection.accentColor,
                      }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddAllWant}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E5A93C] px-4 py-3 text-xs font-semibold text-[#0A0B0E] shadow-lg shadow-[#E5A93C]/20 transition-all hover:bg-[#F2BE5C] active:scale-[0.98]"
                >
                  <BookmarkPlus className="h-4 w-4" />
                  一键将全专题加入想看
                </button>
              </div>

              {batchFeedback && (
                <p className="mt-3 text-xs text-[#5EEAD4]">{batchFeedback}</p>
              )}
            </div>

            {/* Right: Fanned Poster Art + Stats */}
            <div className="flex flex-col items-center lg:col-span-4">
              <div className="relative flex h-56 items-end justify-center">
                {collection.movies.slice(0, 3).map((item, idx) => {
                  const poses = [
                    "-translate-x-6 rotate-[-8deg] scale-90 opacity-85",
                    "z-20 scale-100 shadow-2xl",
                    "translate-x-6 rotate-[8deg] scale-90 opacity-85",
                  ];
                  return (
                    <button
                      key={item.movie.id}
                      type="button"
                      onClick={() => {
                        setAutoPlayTrailer(false);
                        setSelectedMovie(item.movie);
                      }}
                      className={`-mx-6 h-48 w-32 overflow-hidden rounded-xl border border-white/20 bg-[#141824] shadow-2xl transition-transform duration-300 hover:z-30 hover:scale-105 ${
                        poses[idx] ?? ""
                      }`}
                    >
                      {item.movie.posterUrl && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.movie.posterUrl}
                          alt={item.movie.title}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid w-full grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#111520] p-3 text-center">
                <div>
                  <div className="text-[10px] text-[#7E8696]">入选佳作</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-[#F5F2EB]">
                    {collection.stats.count} 部
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#7E8696]">平均综合分</div>
                  <div
                    className="mt-0.5 font-mono text-sm font-bold"
                    style={{ color: collection.accentColor }}
                  >
                    {collection.stats.avgConsensus.toFixed(1)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#7E8696]">总片长</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-[#CBD5E1]">
                    {collection.stats.totalRuntimeHours}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Numbered Screening Pathway List */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-white/8 pb-3">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#F7F4ED]">
                推荐放映序列 · Screening Order
              </h2>
              <p className="mt-0.5 text-xs text-[#8D95A5]">
                按策展情绪节奏编排的观影顺位，点击任意影片可展开完整五维评分雷达与官方预告片。
              </p>
            </div>
            <span className="font-mono text-xs text-[#7E8696]">
              CURATED BY {collection.curatorName}
            </span>
          </div>

          <div className="space-y-4">
            {collection.movies.map(
              ({ movie, essayNote, chapterLabel }, idx) => {
                const wl = watchlist.entries[movie.id];
                const isWatched = wl?.status === "watched";
                const isWant = wl?.status === "want";

                return (
                  <article
                    key={movie.id}
                    className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/10 bg-[#0F131C]/95 p-4 transition-all hover:border-white/25 hover:bg-[#131824] sm:flex-row sm:p-5"
                  >
                    {/* Poster + sequence badge */}
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlayTrailer(false);
                        setSelectedMovie(movie);
                      }}
                      className="relative mx-auto aspect-[2/3] w-36 shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-xl sm:mx-0 sm:w-32"
                    >
                      <MoviePoster
                        title={movie.title}
                        originalTitle={movie.originalTitle}
                        director={movie.director}
                        year={movie.year}
                        region={movie.region}
                        posterUrl={movie.posterUrl}
                        palette={movie.palette}
                        motif={movie.motif}
                        showTopMeta={false}
                        className="h-full w-full"
                      />
                      <span
                        className="absolute top-2 left-2 rounded-lg px-2 py-0.5 font-mono text-xs font-bold text-[#090A0D] shadow-md"
                        style={{ backgroundColor: collection.accentColor }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </button>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            {chapterLabel && (
                              <span
                                className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
                                style={{
                                  borderColor: `${collection.accentColor}45`,
                                  backgroundColor: `${collection.accentColor}14`,
                                  color: collection.accentColor,
                                }}
                              >
                                {chapterLabel}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-2 py-0.5 font-mono text-[10px] text-[#5EEAD4]">
                              <Sparkles className="h-3 w-3" />
                              遗珠 {movie.metrics.hiddenGemScore}
                            </span>
                          </div>

                          <div className="flex items-baseline gap-1 font-mono">
                            <span className="text-lg font-bold text-[#E5A93C]">
                              {movie.metrics.consensusScore.toFixed(1)}
                            </span>
                            <span className="text-[11px] text-[#7E8696]">
                              / 10 综合
                            </span>
                          </div>
                        </div>

                        <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <button
                            type="button"
                            onClick={() => {
                              setAutoPlayTrailer(false);
                              setSelectedMovie(movie);
                            }}
                            className="text-left font-editorial text-2xl font-semibold text-[#F7F4ED] transition-colors hover:text-[#F5D082]"
                          >
                            {movie.title}
                          </button>
                          <span className="font-editorial text-xs italic text-[#8D95A5]">
                            {movie.originalTitle}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9BA2B2]">
                          <span>{movie.year}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {movie.runtime} 分钟
                          </span>
                          <span>{movie.countries.join(" / ")}</span>
                          <span className="inline-flex items-center gap-1">
                            导演：
                            {parseDirectorNames(movie.director).map(
                              (dirName, i, arr) => (
                                <React.Fragment key={dirName}>
                                  <Link
                                    href={`/person/${encodeURIComponent(dirName)}?role=director`}
                                    className="text-[#F2C97D] hover:underline"
                                  >
                                    {dirName}
                                  </Link>
                                  {i < arr.length - 1 && <span>/</span>}
                                </React.Fragment>
                              )
                            )}
                          </span>
                        </div>

                        {/* Curatorial Essay Note */}
                        <p
                          className="mt-3 rounded-xl border border-white/8 bg-[#0A0C12] px-3.5 py-2.5 text-xs leading-relaxed text-[#E6DFD2] sm:text-sm"
                          style={{
                            borderLeftWidth: "3px",
                            borderLeftColor: collection.accentColor,
                          }}
                        >
                          <strong
                            className="mr-1.5 text-[11px] uppercase"
                            style={{ color: collection.accentColor }}
                          >
                            入选导读：
                          </strong>
                          {essayNote}
                        </p>
                      </div>

                      {/* Bottom row: 4-platform scores + action buttons */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-3">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          {(
                            [
                              "douban",
                              "imdb",
                              "rottenTomatoes",
                              "metacritic",
                            ] as const
                          ).map((key) => {
                            const meta = PLATFORM_META[key];
                            const val = movie.ratings[key].value;
                            return (
                              <span
                                key={key}
                                className="rounded-lg border border-white/8 bg-white/[0.03] px-2 py-1 text-[#A1A7B5]"
                              >
                                {meta.shortLabel}{" "}
                                <strong style={{ color: meta.color }}>
                                  {formatPlatformScore(key, val)}
                                </strong>
                              </span>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setAutoPlayTrailer(false);
                              setSelectedMovie(movie);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-colors hover:border-[#E5A93C]/50 hover:text-[#F5D082]"
                          >
                            <Radar className="h-3.5 w-3.5 text-[#E5A93C]" />
                            评分雷达
                          </button>

                          {movie.trailer && (
                            <button
                              type="button"
                              onClick={() => {
                                setAutoPlayTrailer(true);
                                setSelectedMovie(movie);
                              }}
                              className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-white/25 hover:text-white"
                            >
                              <Play className="h-3 w-3 fill-current text-[#E5A93C]" />
                              预告片
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              watchlist.upsertEntry(movie, {
                                status: isWatched ? "want" : "watched",
                              })
                            }
                            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                              isWatched
                                ? "border-[#2CB67D]/50 bg-[#2CB67D]/15 text-[#6EE7B7]"
                                : isWant
                                  ? "border-[#E5A93C]/50 bg-[#E5A93C]/15 text-[#F5D082]"
                                  : "border-white/12 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/10"
                            }`}
                          >
                            {isWatched ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                已看过
                              </>
                            ) : isWant ? (
                              <>
                                <BookmarkCheck className="h-3.5 w-3.5" />
                                想看中
                              </>
                            ) : (
                              <>
                                <Bookmark className="h-3.5 w-3.5" />
                                标记已看
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              }
            )}
          </div>
        </section>

        {/* Explore Other Curated Pathways */}
        <section className="space-y-4 border-t border-white/10 pt-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Film className="h-4 w-4 text-[#E5A93C]" />
              <h2 className="font-editorial text-xl font-semibold text-[#F7F4ED]">
                继续探索其他策展专题
              </h2>
            </div>
            <Link
              href="/?tab=collections"
              className="text-xs text-[#E5A93C] hover:underline"
            >
              查看全部 {RESOLVED_COLLECTIONS.length} 期专题 →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {otherCollections.map((col) => (
              <CuratedCollectionCard
                key={col.slug}
                collection={col}
                watchlistEntries={watchlist.entries}
                compact
              />
            ))}
          </div>
        </section>
      </main>

      {/* Movie Detail Modal */}
      <MovieDetailModal
        movie={selectedMovie}
        similarMovies={similarMovies}
        watchlistEntry={
          selectedMovie ? watchlist.entries[selectedMovie.id] : undefined
        }
        autoPlayTrailer={autoPlayTrailer}
        filmCountMap={FILM_COUNT_MAP}
        onClose={() => {
          setSelectedMovie(null);
          setAutoPlayTrailer(false);
        }}
        onSelectMovie={(m) => {
          setAutoPlayTrailer(false);
          setSelectedMovie(m);
        }}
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
