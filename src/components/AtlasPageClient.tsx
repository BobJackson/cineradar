"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Film, Globe2, Radar } from "lucide-react";
import { AtlasRegionId } from "@/data/cinema-atlas";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { CinemaFilmTimeline } from "@/components/CinemaFilmTimeline";
import { MovieDetailModal } from "@/components/MovieDetailModal";
import { WorldCinemaAtlas } from "@/components/WorldCinemaAtlas";
import { useWatchlist } from "@/hooks/useWatchlist";
import { getPersonFilmCountMap } from "@/lib/people";
import { getSimilarMovies } from "@/lib/scoring";
import { EnrichedMovie } from "@/types/movie";

interface AtlasPageClientProps {
  initialRegionId?: AtlasRegionId;
}

const FILM_COUNT_MAP = getPersonFilmCountMap(CURATED_MOVIES);

export function AtlasPageClient({
  initialRegionId = "taiwan",
}: AtlasPageClientProps) {
  const router = useRouter();
  const watchlist = useWatchlist();
  const [selectedMovie, setSelectedMovie] = useState<EnrichedMovie | null>(null);
  const [autoPlayTrailer, setAutoPlayTrailer] = useState(false);

  const similarMovies = useMemo(() => {
    if (!selectedMovie) return [];
    return getSimilarMovies(selectedMovie, CURATED_MOVIES, 4);
  }, [selectedMovie]);

  return (
    <div className="relative min-h-screen pb-24">
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#08090C]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E6E2D8] transition-colors hover:border-white/25 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              返回影探大厅
            </Link>

            <div className="hidden items-center gap-1.5 sm:flex">
              <a
                href="#world-atlas-section"
                className="inline-flex items-center gap-1 rounded-xl border border-[#E5A93C]/30 bg-[#E5A93C]/10 px-2.5 py-1.5 text-xs text-[#F5D082] hover:bg-[#E5A93C]/20"
              >
                <Globe2 className="h-3.5 w-3.5" />
                世界地理版图
              </a>
              <a
                href="#filmstrip-timeline-section"
                className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-[#CBD5E1] hover:border-white/25 hover:text-white"
              >
                <Film className="h-3.5 w-3.5 text-[#E5A93C]" />
                1957–2025 胶片轴
              </a>
            </div>
          </div>

          <Link href="/" className="flex items-center gap-1.5 text-xs">
            <Radar className="h-4 w-4 text-[#E5A93C]" />
            <span className="font-editorial font-semibold text-[#F5F2EB]">
              影探雷达 · CineRadar
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-10 px-4 pt-8 sm:px-6 lg:px-8">
        <div id="world-atlas-section">
          <WorldCinemaAtlas
            initialRegionId={initialRegionId}
            watchlistEntries={watchlist.entries}
            onSelectMovie={(m, playTrailer) => {
              setAutoPlayTrailer(Boolean(playTrailer));
              setSelectedMovie(m);
            }}
            onToggleWatchlist={watchlist.toggleWant}
          />
        </div>

        <div id="filmstrip-timeline-section">
          <CinemaFilmTimeline
            onSelectMovie={(m) => {
              setAutoPlayTrailer(false);
              setSelectedMovie(m);
            }}
          />
        </div>
      </main>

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
