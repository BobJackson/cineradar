"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock, Film } from "lucide-react";
import { ResolvedCollection } from "@/data/collections";
import { WatchlistEntry } from "@/types/movie";

interface CuratedCollectionCardProps {
  collection: ResolvedCollection;
  watchlistEntries: Record<string, WatchlistEntry>;
  compact?: boolean;
}

export function CuratedCollectionCard({
  collection,
  watchlistEntries,
  compact = false,
}: CuratedCollectionCardProps) {
  const watchedCount = collection.movies.filter(
    (item) => watchlistEntries[item.movie.id]?.status === "watched"
  ).length;
  const totalCount = collection.stats.count;
  const progressPct =
    totalCount > 0 ? Math.round((watchedCount / totalCount) * 100) : 0;

  // Pick 3 signature posters for the fanned cinema deck
  const fanPosters = collection.movies.slice(0, 3);

  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0F121A] transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-2xl"
      style={{
        boxShadow: `0 22px 60px -28px ${collection.glowColor}`,
      }}
    >
      {/* Ambient accent wash */}
      <div
        className="pointer-events-none absolute -top-16 -right-12 h-52 w-52 rounded-full opacity-55 blur-3xl transition-opacity duration-500 group-hover:opacity-85"
        style={{ backgroundColor: collection.glowColor }}
      />

      {/* Top Stage: Fanned 3-Poster Visual */}
      <div
        className={`relative overflow-hidden border-b border-white/8 bg-[#090B10] ${
          compact ? "h-44 px-5 pt-5" : "h-56 px-6 pt-6"
        }`}
      >
        {/* Subtle blurred background from lead movie */}
        {fanPosters[0]?.movie.posterUrl && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={fanPosters[0].movie.posterUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-25 blur-2xl saturate-150"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F121A] via-[#0F121A]/35 to-transparent" />

        {/* Issue & score pills */}
        <div className="relative z-20 flex items-center justify-between">
          <span
            className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase backdrop-blur-md"
            style={{
              borderColor: `${collection.accentColor}55`,
              backgroundColor: `${collection.accentColor}1a`,
              color: collection.accentColor,
            }}
          >
            {collection.issueNumber}
          </span>
          <span className="rounded-full border border-white/12 bg-black/55 px-2.5 py-0.5 font-mono text-[11px] text-[#E5A93C] backdrop-blur-md">
            均分 {collection.stats.avgConsensus.toFixed(1)}
          </span>
        </div>

        {/* 3 Fanned Theatrical Posters */}
        <div className="relative z-10 mt-3 flex items-end justify-center">
          {fanPosters.map((item, idx) => {
            const transforms = [
              "-translate-x-5 rotate-[-7deg] scale-90 opacity-85 group-hover:-translate-x-8 group-hover:rotate-[-10deg]",
              "z-20 scale-100 shadow-2xl group-hover:-translate-y-1.5",
              "translate-x-5 rotate-[7deg] scale-90 opacity-85 group-hover:translate-x-8 group-hover:rotate-[10deg]",
            ];
            return (
              <div
                key={item.movie.id}
                className={`relative -mx-4 overflow-hidden rounded-xl border border-white/20 bg-[#141824] shadow-xl transition-all duration-500 ${
                  compact ? "h-28 w-20" : "h-36 w-24"
                } ${transforms[idx] ?? ""}`}
              >
                {item.movie.posterUrl && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={item.movie.posterUrl}
                    alt={item.movie.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Editorial Copy & Progress */}
      <div className={`relative z-10 flex flex-1 flex-col justify-between ${compact ? "p-4" : "p-5"}`}>
        <div>
          <p className="font-editorial text-[11px] italic text-[#8D95A5]">
            {collection.englishTitle}
          </p>
          <h3
            className={`mt-1 font-editorial font-semibold leading-snug text-[#F7F4ED] transition-colors group-hover:text-[#F5D082] ${
              compact ? "text-lg" : "text-xl"
            }`}
          >
            {collection.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A1A7B5]">
            {collection.tagline}
          </p>
        </div>

        <div className="mt-4 space-y-3 border-t border-white/8 pt-3.5">
          {/* Progress bar */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1 text-[#9BA2B2]">
                <CheckCircle2
                  className="h-3.5 w-3.5"
                  style={{
                    color: watchedCount > 0 ? collection.accentColor : "#64748B",
                  }}
                />
                集邮进度 {watchedCount} / {totalCount} 部
              </span>
              <span className="font-mono text-[#7E8696]">{progressPct}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: collection.accentColor,
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#8D95A5]">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Film className="h-3 w-3" />
                {totalCount} 部精选
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {collection.stats.totalRuntimeHours}
              </span>
            </div>
            <span
              className="inline-flex items-center gap-0.5 font-medium transition-transform group-hover:translate-x-0.5"
              style={{ color: collection.accentColor }}
            >
              进入专题
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
