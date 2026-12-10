"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  GripHorizontal,
  Sparkles,
} from "lucide-react";
import { CINEMA_ERAS, getTimelineMovies } from "@/data/cinema-atlas";
import { MoviePoster } from "@/components/MoviePoster";
import { EnrichedMovie } from "@/types/movie";

interface CinemaFilmTimelineProps {
  movies?: EnrichedMovie[];
  onSelectMovie: (movie: EnrichedMovie) => void;
}

function SprocketTrack({ count = 48 }: { count?: number }) {
  return (
    <div
      className="pointer-events-none flex items-center justify-between gap-4 overflow-hidden px-4 py-2"
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <span
          key={idx}
          className="h-2.5 w-4 shrink-0 rounded-[3px] border border-[#E5A93C]/22 bg-[#050608] shadow-inner"
        />
      ))}
    </div>
  );
}

export function CinemaFilmTimeline({
  movies,
  onSelectMovie,
}: CinemaFilmTimelineProps) {
  const orderedMovies = useMemo(
    () => (movies ? getTimelineMovies(movies) : getTimelineMovies()),
    [movies]
  );

  const trackRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const isDraggingRef = useRef(false);
  const capturedPointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const dragMovedRef = useRef(false);

  const [dragging, setDragging] = useState(false);
  const [activeEraId, setActiveEraId] = useState<string>("classic");
  const [hoveredTickId, setHoveredTickId] = useState<string | null>(null);
  const [scrollPct, setScrollPct] = useState(0);

  const minYear = 1950;
  const maxYear = Math.max(
    2026,
    orderedMovies[orderedMovies.length - 1]?.year ?? 2026
  );

  const updateScrollProgress = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const pct = Math.min(100, Math.max(0, (el.scrollLeft / maxScroll) * 100));
    setScrollPct(pct);

    // Infer closest visible era from scroll position
    const approxIdx = Math.min(
      orderedMovies.length - 1,
      Math.max(0, Math.round((el.scrollLeft / maxScroll) * (orderedMovies.length - 1)))
    );
    const currentYear = orderedMovies[approxIdx]?.year ?? 1957;
    const matchedEra = CINEMA_ERAS.find(
      (era) => currentYear >= era.startYear && currentYear <= era.endYear
    );
    if (matchedEra) {
      setActiveEraId(matchedEra.id);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || e.button !== 0) return;
    isDraggingRef.current = true;
    capturedPointerIdRef.current = null;
    dragMovedRef.current = false;
    startXRef.current = e.clientX;
    startScrollLeftRef.current = el.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (!dragMovedRef.current && Math.abs(dx) > 6) {
      dragMovedRef.current = true;
      setDragging(true);
      if (capturedPointerIdRef.current === null) {
        trackRef.current.setPointerCapture(e.pointerId);
        capturedPointerIdRef.current = e.pointerId;
      }
    }
    if (dragMovedRef.current) {
      trackRef.current.scrollLeft = startScrollLeftRef.current - dx * 1.25;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDragging(false);
    if (
      capturedPointerIdRef.current !== null &&
      trackRef.current?.hasPointerCapture(e.pointerId)
    ) {
      trackRef.current.releasePointerCapture(e.pointerId);
    }
    capturedPointerIdRef.current = null;
  };

  const scrollByAmount = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const jumpToMovie = (movieId: string) => {
    const node = frameRefs.current[movieId];
    const container = trackRef.current;
    if (!node || !container) return;
    const targetLeft =
      node.offsetLeft - container.clientWidth / 2 + node.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  };

  const jumpToEra = (eraId: string) => {
    setActiveEraId(eraId);
    const era = CINEMA_ERAS.find((e) => e.id === eraId);
    if (!era) return;
    const firstInEra = orderedMovies.find(
      (m) => m.year >= era.startYear && m.year <= era.endYear
    );
    if (firstInEra) {
      jumpToMovie(firstInEra.id);
    }
  };

  const hoveredTickMovie = hoveredTickId
    ? orderedMovies.find((m) => m.id === hoveredTickId) ?? null
    : null;

  return (
    <section className="overflow-hidden rounded-3xl border border-[#E5A93C]/22 bg-[#090B11] shadow-[0_30px_90px_-32px_rgba(0,0,0,0.9)]">
      {/* Header + Era Jump Pills */}
      <div className="flex flex-col gap-4 border-b border-white/8 bg-[#0D1019] px-5 py-5 sm:px-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] text-[#E5A93C] uppercase">
            <Film className="h-3.5 w-3.5" />
            <span>35MM Cinema Timeline · 1950 — {maxYear} 影史胶片时间轴</span>
          </div>
          <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#F7F4ED] sm:text-3xl">
            横向拖拽胶片，穿越 {maxYear - minYear} 年世界影史高光
          </h2>
          <p className="mt-1 flex items-center gap-2 text-xs text-[#9BA2B2]">
            <GripHorizontal className="h-3.5 w-3.5 text-[#E5A93C]" />
            <span>按住胶片左右拖拽，或点击年代刻度定位 · 点击任意画格展开五平台评分雷达</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CINEMA_ERAS.map((era) => {
            const active = activeEraId === era.id;
            const isLatest = era.id === "latest";
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => jumpToEra(era.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "border-[#E5A93C] bg-[#E5A93C] text-[#090A0D]"
                    : isLatest
                      ? "border-[#E5A93C]/45 bg-[#E5A93C]/12 text-[#F5D082] hover:border-[#E5A93C] hover:bg-[#E5A93C]/22"
                      : "border-white/10 bg-white/[0.04] text-[#A1A7B5] hover:border-[#E5A93C]/45 hover:text-[#F5D082]"
                }`}
              >
                <span className="font-mono">{era.label}</span>
              </button>
            );
          })}

          <div className="ml-1 hidden items-center gap-1 sm:flex">
            <button
              type="button"
              onClick={() => scrollByAmount(-560)}
              aria-label="向左滚动胶片"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#CBD5E1] transition-colors hover:border-[#E5A93C]/50 hover:text-[#F5D082]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(560)}
              aria-label="向右滚动胶片"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#CBD5E1] transition-colors hover:border-[#E5A93C]/50 hover:text-[#F5D082]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Analog 35mm Filmstrip Reel */}
      <div className="relative bg-gradient-to-b from-[#0E0D0B] via-[#0B0C10] to-[#0E0D0B]">
        {/* Top sprocket track */}
        <div className="border-b border-[#E5A93C]/15 bg-[#0C0B0A]">
          <SprocketTrack count={44} />
        </div>

        {/* Left & right atmospheric fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#090B11] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#090B11] to-transparent" />

        {/* Draggable Horizontal Film Frames */}
        <div
          ref={trackRef}
          onScroll={updateScrollProgress}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`flex items-stretch gap-4 overflow-x-auto px-6 py-6 select-none ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ scrollbarWidth: "none" }}
        >
          {orderedMovies.map((movie, idx) => {
            const prevYear = idx > 0 ? orderedMovies[idx - 1].year : null;
            const prevDecade = prevYear ? Math.floor(prevYear / 10) * 10 : null;
            const thisDecade = Math.floor(movie.year / 10) * 10;
            const isDecadeStart = idx === 0 || prevDecade !== thisDecade;

            return (
              <React.Fragment key={movie.id}>
                {/* Vintage Decade Gate Divider */}
                {isDecadeStart && (
                  <div className="flex w-14 shrink-0 flex-col items-center justify-between rounded-2xl border border-[#E5A93C]/25 bg-gradient-to-b from-[#1D160A]/90 via-[#12110E] to-[#1D160A]/90 py-4 text-center">
                    <span className="font-mono text-[9px] tracking-[0.22em] text-[#E5A93C]/70 uppercase">
                      ERA
                    </span>
                    <div
                      className="font-mono text-lg font-bold tracking-widest text-[#E5A93C]"
                      style={{ writingMode: "vertical-rl" }}
                    >
                      {thisDecade}s
                    </div>
                    <span className="font-mono text-[9px] text-[#7E8696]">
                      35MM
                    </span>
                  </div>
                )}

                {/* Individual 35mm Film Frame */}
                <button
                  type="button"
                  ref={(el) => {
                    frameRefs.current[movie.id] = el;
                  }}
                  onClick={() => {
                    if (dragMovedRef.current) return;
                    onSelectMovie(movie);
                  }}
                  className="group relative flex w-[198px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#E5A93C]/18 bg-[#12141B] p-2.5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E5A93C]/65 hover:shadow-[0_20px_50px_-18px_rgba(229,169,60,0.45)] focus:outline-none focus:ring-2 focus:ring-[#E5A93C]/60 sm:w-[214px]"
                >
                  {/* Film code header */}
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
                    <span className="inline-flex items-center gap-1 font-bold tracking-wider text-[#E5A93C]">
                      {movie.year}
                      {movie.year >= 2025 && (
                        <span className="rounded bg-[#E5A93C]/20 px-1 py-[1px] text-[8px] font-semibold tracking-normal text-[#F5D082]">
                          NEW
                        </span>
                      )}
                    </span>
                    <span className="text-[#7E8696]">
                      F{String(idx + 1).padStart(2, "0")} · {movie.countries[0]}
                    </span>
                  </div>

                  {/* Poster inside negative frame */}
                  <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-white/12 bg-black">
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
                      className="h-full w-full pointer-events-none"
                    />
                    <div className="pointer-events-none absolute top-2 right-2 rounded-lg border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-xs font-bold text-[#E5A93C] backdrop-blur-md">
                      {movie.metrics.consensusScore.toFixed(1)}
                    </div>
                    {movie.metrics.hiddenGemScore >= 76 && (
                      <div className="pointer-events-none absolute top-2 left-2 inline-flex items-center gap-0.5 rounded-lg border border-[#2DD4BF]/40 bg-[#081A18]/85 px-1.5 py-0.5 font-mono text-[10px] text-[#5EEAD4] backdrop-blur-md">
                        <Sparkles className="h-2.5 w-2.5" />
                        {movie.metrics.hiddenGemScore}
                      </div>
                    )}
                  </div>

                  {/* Frame caption */}
                  <div className="mt-2.5 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="line-clamp-1 text-sm font-semibold text-[#F7F4ED] group-hover:text-[#F5D082]">
                        {movie.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-[#8D95A5]">
                        {movie.director}
                      </p>
                    </div>
                    <p className="mt-1.5 line-clamp-1 font-editorial text-[10px] italic text-[#6F7788]">
                      {movie.originalTitle}
                    </p>
                  </div>
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom sprocket track */}
        <div className="border-t border-[#E5A93C]/15 bg-[#0C0B0A]">
          <SprocketTrack count={44} />
        </div>
      </div>

      {/* Chronological 1950–2026 Scrubber Ruler */}
      <div className="border-t border-white/8 bg-[#0C0F18] px-5 py-4 sm:px-7">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="font-mono text-[#8D95A5]">
            1950 — {maxYear} 胶片刻度尺（{orderedMovies.length} 格）
          </span>
          <span className="truncate font-medium text-[#F5D082]">
            {hoveredTickMovie
              ? `${hoveredTickMovie.year} ·《${hoveredTickMovie.title}》(${hoveredTickMovie.countries[0]} · 综合 ${hoveredTickMovie.metrics.consensusScore.toFixed(1)})`
              : `当前胶片进度 ${Math.round(scrollPct)}% · 点击任意金点瞬间定位`}
          </span>
        </div>

        <div className="relative h-9 w-full">
          {/* Baseline rail */}
          <div className="absolute inset-x-0 top-3.5 h-0.5 rounded-full bg-white/10" />
          {/* Progress highlight */}
          <div
            className="absolute top-3.5 left-0 h-0.5 rounded-full bg-[#E5A93C]/65 transition-all duration-150"
            style={{ width: `${scrollPct}%` }}
          />

          {/* Individual movie golden ticks positioned chronologically */}
          {orderedMovies.map((movie, idx) => {
            const rawPct =
              ((movie.year - minYear) / Math.max(1, maxYear - minYear)) * 100;
            const sameYearAll = orderedMovies.filter(
              (m) => m.year === movie.year
            );
            const sameYearRank = orderedMovies
              .slice(0, idx)
              .filter((m) => m.year === movie.year).length;
            const centeredOffset =
              (sameYearRank - (sameYearAll.length - 1) / 2) * 0.22;
            const leftPct = Math.min(99.2, Math.max(0.8, rawPct + centeredOffset));
            const isHovered = hoveredTickId === movie.id;

            return (
              <button
                key={`tick-${movie.id}`}
                type="button"
                onClick={() => jumpToMovie(movie.id)}
                onMouseEnter={() => setHoveredTickId(movie.id)}
                onMouseLeave={() => setHoveredTickId(null)}
                aria-label={`定位到 ${movie.year} 年《${movie.title}》`}
                style={{ left: `${leftPct}%` }}
                className="group absolute top-1 -translate-x-1/2 p-1 focus:outline-none"
              >
                <span
                  className={`block rounded-full transition-all ${
                    isHovered
                      ? "h-3.5 w-3.5 bg-[#E5A93C] shadow-[0_0_12px_#E5A93C]"
                      : "h-2.5 w-1.5 bg-[#E5A93C]/70 hover:bg-[#F5D082]"
                  }`}
                />
              </button>
            );
          })}

          {/* Decade axis markers */}
          {[1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, maxYear].map((yr) => {
            const leftPct = ((yr - minYear) / (maxYear - minYear)) * 100;
            return (
              <span
                key={yr}
                style={{ left: `${leftPct}%` }}
                className="pointer-events-none absolute bottom-0 -translate-x-1/2 font-mono text-[9.5px] text-[#697082]"
              >
                {yr}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
