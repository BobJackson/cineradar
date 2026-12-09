"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Clapperboard, Users } from "lucide-react";
import { CURATED_MOVIES } from "@/data/curated-movies";
import {
  getCastCredits,
  getDirectorCredits,
  getPersonAvatarStyle,
  getPersonFilmCountMap,
} from "@/lib/people";
import { EnrichedMovie, PersonCredit, PersonRole } from "@/types/movie";

const CURATED_COUNTS = getPersonFilmCountMap(CURATED_MOVIES);

interface CastAndCrewSectionProps {
  movie: EnrichedMovie;
  /** Optional in-page callback (e.g. inside MovieDetailModal on home) */
  onSelectPerson?: (name: string, role: PersonRole) => void;
  /** Optional film count map when additional movies are loaded in memory */
  filmCountMap?: Map<string, number>;
}

function PersonAvatar({
  credit,
  isDirector,
}: {
  credit: PersonCredit;
  isDirector: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const avatar = getPersonAvatarStyle(credit.name);

  if (credit.profileUrl && !imgFailed) {
    return (
      <div
        className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-full border ${
          isDirector ? "border-[#E5A93C]/55" : "border-white/15"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={credit.profileUrl}
          alt={credit.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-gradient-to-br font-editorial text-xs font-semibold ${
        isDirector
          ? "border-[#E5A93C]/55 from-[#E5A93C]/30 to-[#78350F]/45 text-[#F8DF9F]"
          : `${avatar.bg} ${avatar.ring}`
      }`}
    >
      {avatar.initials}
    </div>
  );
}

function PersonCardItem({
  credit,
  count,
  onSelectPerson,
}: {
  credit: PersonCredit;
  count: number;
  onSelectPerson?: (name: string, role: PersonRole) => void;
}) {
  const isDirector = credit.role === "director";
  const href = `/person/${encodeURIComponent(credit.name)}?role=${credit.role}`;

  const inner = (
    <>
      <PersonAvatar credit={credit} isDirector={isDirector} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-semibold text-[#F5F2EB] transition-colors group-hover:text-[#F5D082]">
            {credit.name}
          </span>
          {count > 1 && (
            <span
              className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                isDirector
                  ? "bg-[#E5A93C]/20 text-[#F5D082]"
                  : "bg-[#2DD4BF]/15 text-[#5EEAD4]"
              }`}
            >
              {count}部
            </span>
          )}
        </div>
        <p className="mt-0.5 truncate text-[11px] text-[#8D95A5]">
          {isDirector
            ? "导演 · Director"
            : credit.character
              ? `饰 ${credit.character}`
              : "领衔主演"}
        </p>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-[#5C6475] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#E5A93C]" />
    </>
  );

  const sharedClass = `group flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
    isDirector
      ? "border-[#E5A93C]/28 bg-gradient-to-r from-[#1D160A]/90 to-[#111520] hover:border-[#E5A93C]/60 hover:bg-[#221A0C]"
      : "border-white/8 bg-[#111520]/90 hover:border-white/25 hover:bg-[#171C2B]"
  }`;

  if (onSelectPerson) {
    return (
      <button
        type="button"
        onClick={() => onSelectPerson(credit.name, credit.role)}
        className={sharedClass}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link href={href} className={sharedClass}>
      {inner}
    </Link>
  );
}

export function CastAndCrewSection({
  movie,
  onSelectPerson,
  filmCountMap,
}: CastAndCrewSectionProps) {
  const directors = getDirectorCredits(movie);
  const cast = getCastCredits(movie);
  const counts = filmCountMap ?? CURATED_COUNTS;

  if (directors.length === 0 && cast.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-[#0E121B]/95 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[#E5A93C]" />
          <h3 className="text-xs font-semibold tracking-wider text-[#F5F2EB] uppercase">
            导演与演职员表 · Cast &amp; Crew
          </h3>
        </div>
        <span className="text-[11px] text-[#7E8696]">
          点击任意导演或演员，按影人查看全部作品
        </span>
      </div>

      {/* Directors */}
      {directors.length > 0 && (
        <div className="mb-4">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-[#F2C97D]">
            <Clapperboard className="h-3.5 w-3.5" />
            <span>导演</span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {directors.map((director) => (
              <PersonCardItem
                key={`dir-${director.name}`}
                credit={director}
                count={counts.get(director.name) ?? 1}
                onSelectPerson={onSelectPerson}
              />
            ))}
          </div>
        </div>
      )}

      {/* Cast */}
      {cast.length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between text-[11px] text-[#8D95A5]">
            <span>领衔主演（{cast.length} 人）</span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {cast.map((actor) => (
              <PersonCardItem
                key={`cast-${actor.name}`}
                credit={actor}
                count={counts.get(actor.name) ?? 1}
                onSelectPerson={onSelectPerson}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
