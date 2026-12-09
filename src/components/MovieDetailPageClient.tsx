"use client";

import React from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Star } from "lucide-react";
import { useWatchlist } from "@/hooks/useWatchlist";
import { EnrichedMovie } from "@/types/movie";

export function MovieDetailWatchlistBox({ movie }: { movie: EnrichedMovie }) {
  const watchlist = useWatchlist();
  const entry = watchlist.entries[movie.id];

  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-[#111520] p-4">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => watchlist.upsertEntry(movie, { status: "want" })}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
            entry?.status === "want"
              ? "border-[#E5A93C]/55 bg-[#E5A93C]/18 text-[#F5D082]"
              : "border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/10"
          }`}
        >
          {entry?.status === "want" ? (
            <BookmarkCheck className="h-3.5 w-3.5" />
          ) : (
            <Bookmark className="h-3.5 w-3.5" />
          )}
          加入想看
        </button>
        <button
          type="button"
          onClick={() => watchlist.upsertEntry(movie, { status: "watched" })}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
            entry?.status === "watched"
              ? "border-[#2CB67D]/55 bg-[#2CB67D]/18 text-[#6EE7B7]"
              : "border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/10"
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          标记已看
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-3">
        <span className="text-xs text-[#8D95A5]">我的个人评分</span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() =>
                watchlist.upsertEntry(movie, {
                  status: entry?.status ?? "watched",
                  userRating: star,
                })
              }
              aria-label={`打 ${star} 星`}
              className="p-0.5"
            >
              <Star
                className={`h-4 w-4 ${
                  (entry?.userRating ?? 0) >= star
                    ? "fill-[#E5A93C] text-[#E5A93C]"
                    : "text-white/25 hover:text-[#E5A93C]"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
