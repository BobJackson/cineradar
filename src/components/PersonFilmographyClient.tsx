"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Clapperboard,
  ExternalLink,
  Film,
  Loader2,
  Radar,
  Sparkles,
  Users,
} from "lucide-react";
import { CURATED_MOVIES } from "@/data/curated-movies";
import { MovieCard } from "@/components/MovieCard";
import { MovieDetailModal } from "@/components/MovieDetailModal";
import { useWatchlist } from "@/hooks/useWatchlist";
import { IS_STATIC_EXPORT } from "@/lib/assets";
import { getPersonAvatarStyle, getPersonFilmCountMap } from "@/lib/people";
import { getSimilarMovies } from "@/lib/scoring";
import {
  EnrichedMovie,
  PersonFilmography,
  PersonRole,
} from "@/types/movie";

const KEY_TMDB_STORAGE = "cineradar.tmdb_token.v1";
const KEY_OMDB_STORAGE = "cineradar.omdb_key.v1";

interface PersonFilmographyClientProps {
  initialPerson: PersonFilmography;
  initialRoleFilter?: "all" | PersonRole;
}

export function PersonFilmographyClient({
  initialPerson,
  initialRoleFilter = "all",
}: PersonFilmographyClientProps) {
  const router = useRouter();
  const watchlist = useWatchlist();

  const [person, setPerson] = useState<PersonFilmography>(initialPerson);
  const [roleTab, setRoleTab] = useState<"all" | PersonRole>(() => {
    if (
      initialRoleFilter === "director" &&
      initialPerson.directedMovies.length > 0
    ) {
      return "director";
    }
    if (
      initialRoleFilter === "actor" &&
      initialPerson.actedMovies.length > 0
    ) {
      return "actor";
    }
    return "all";
  });
  const [loadingLive, setLoadingLive] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<EnrichedMovie | null>(null);
  const [avatarImgFailed, setAvatarImgFailed] = useState(false);

  // If browser has stored TMDB key, enrich full global filmography automatically
  useEffect(() => {
    if (IS_STATIC_EXPORT || person.source !== "curated") return;
    let tmdb = "";
    let omdb = "";
    try {
      tmdb = window.localStorage.getItem(KEY_TMDB_STORAGE) || "";
      omdb = window.localStorage.getItem(KEY_OMDB_STORAGE) || "";
    } catch {
      return;
    }
    if (!tmdb) return;

    let cancelled = false;
    const syncLive = async () => {
      setLoadingLive(true);
      try {
        const res = await fetch(
          `/api/person/${encodeURIComponent(initialPerson.name)}`,
          {
            headers: {
              "x-tmdb-token": tmdb,
              ...(omdb ? { "x-omdb-key": omdb } : {}),
            },
          }
        );
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as { person?: PersonFilmography };
        if (data.person && !cancelled) {
          setPerson(data.person);
        }
      } catch {
        // keep curated baseline
      } finally {
        if (!cancelled) setLoadingLive(false);
      }
    };
    void syncLive();
    return () => {
      cancelled = true;
    };
  }, [initialPerson.name, person.source]);

  const displayedMovies = useMemo(() => {
    if (roleTab === "director") return person.directedMovies;
    if (roleTab === "actor") return person.actedMovies;
    return person.allMovies;
  }, [person, roleTab]);

  const filmCountMap = useMemo(() => {
    const merged = new Map<string, EnrichedMovie>();
    for (const m of CURATED_MOVIES) merged.set(m.id, m);
    for (const m of person.allMovies) merged.set(m.id, m);
    return getPersonFilmCountMap(Array.from(merged.values()));
  }, [person.allMovies]);

  const similarMovies = useMemo(() => {
    if (!selectedMovie) return [];
    return getSimilarMovies(selectedMovie, CURATED_MOVIES, 4);
  }, [selectedMovie]);

  const heroPoster = person.allMovies[0]?.posterUrl ?? null;
  const heroGlow =
    person.allMovies[0]?.palette.glow ?? "rgba(229, 169, 60, 0.28)";
  const avatarStyle = getPersonAvatarStyle(person.name);

  const doubanUrl = `https://search.douban.com/movie/subject_search?search_text=${encodeURIComponent(
    person.name
  )}`;
  const imdbUrl = `https://www.imdb.com/find/?q=${encodeURIComponent(
    person.name
  )}`;
  const tmdbUrl = `https://www.themoviedb.org/search/person?query=${encodeURIComponent(
    person.name
  )}`;
  const letterboxdUrl = `https://letterboxd.com/search/${encodeURIComponent(
    person.name
  )}/`;

  return (
    <div className="relative min-h-screen pb-24">
      {/* Full-bleed atmospheric backdrop from top-rated film */}
      {heroPoster && (
        <div className="pointer-events-none fixed inset-x-0 top-0 h-[440px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroPoster}
            alt=""
            aria-hidden="true"
            className="h-full w-full scale-125 object-cover opacity-35 blur-3xl saturate-150"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08090C]/55 via-[#08090C]/82 to-[#08090C]" />
        </div>
      )}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[380px] opacity-50 blur-3xl"
        style={{
          background: `radial-gradient(circle at 22% 18%, ${heroGlow} 0%, transparent 62%)`,
        }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#08090C]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E6E2D8] transition-colors hover:border-white/25 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              返回影探大厅
            </Link>
            <Link
              href={`/?person=${encodeURIComponent(person.name)}${
                roleTab !== "all" ? `&personRole=${roleTab}` : ""
              }`}
              className="hidden items-center gap-1.5 rounded-xl border border-[#E5A93C]/25 bg-[#E5A93C]/10 px-3 py-1.5 text-xs text-[#F5D082] transition-colors hover:bg-[#E5A93C]/20 sm:inline-flex"
            >
              在发现大厅按此影人筛选
            </Link>
          </div>

          <Link href="/" className="flex items-center gap-1.5 text-xs">
            <Radar className="h-4 w-4 text-[#E5A93C]" />
            <span className="font-editorial font-semibold text-[#F5F2EB]">
              影探雷达 · CineRadar
            </span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl space-y-8 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Person Profile Hero */}
        <section className="overflow-hidden rounded-3xl border border-white/12 bg-[#0D1018]/90 p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-5">
              {/* Portrait or Cinema Monogram */}
              {person.profileUrl && !avatarImgFailed ? (
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#E5A93C]/40 shadow-xl sm:h-28 sm:w-28">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={person.profileUrl}
                    alt={person.name}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br font-editorial text-3xl font-semibold shadow-xl sm:h-28 sm:w-28 ${avatarStyle.bg} ${avatarStyle.ring}`}
                >
                  {avatarStyle.initials}
                </div>
              )}

              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  {person.roles.includes("director") && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E5A93C]/40 bg-[#E5A93C]/14 px-2.5 py-0.5 text-[11px] font-medium text-[#F5D082]">
                      <Clapperboard className="h-3 w-3" />
                      导演 · Director
                    </span>
                  )}
                  {person.roles.includes("actor") && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#2DD4BF]/35 bg-[#2DD4BF]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#5EEAD4]">
                      <Film className="h-3 w-3" />
                      演员 · Actor
                    </span>
                  )}
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#9BA2B2]">
                    {person.source === "curated"
                      ? "站内严选片库"
                      : "TMDB 全网融合"}
                  </span>
                  {loadingLive && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#38BDF8]">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      正在同步 TMDB 全部作品…
                    </span>
                  )}
                </div>

                <h1 className="font-editorial text-3xl font-semibold text-[#F7F4ED] sm:text-4xl">
                  {person.name}
                </h1>

                {person.biography ? (
                  <p className="mt-2.5 max-w-2xl line-clamp-3 text-xs leading-relaxed text-[#B6BCC9] sm:text-sm">
                    {person.biography}
                  </p>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A7B5] sm:text-sm">
                    以下呈现 {person.name}{" "}
                    在影探雷达中收录的高分代表作与跨平台口碑表现；接入 TMDB Key 后可自动扩展该影人的全网完整片单。
                  </p>
                )}

                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  {[
                    { label: "豆瓣影人", href: doubanUrl, color: "#2CB67D" },
                    { label: "IMDb", href: imdbUrl, color: "#F5C518" },
                    { label: "TMDB", href: tmdbUrl, color: "#22B8CF" },
                    { label: "Letterboxd", href: letterboxdUrl, color: "#F97316" },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#CBD5E1] transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.label}
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:w-[380px] md:grid-cols-2 md:shrink-0">
              <div className="rounded-2xl border border-white/8 bg-[#121622] p-3.5">
                <span className="text-[11px] text-[#7E8696]">收录佳作</span>
                <div className="mt-1 font-mono text-2xl font-bold text-[#F5F2EB]">
                  {person.stats.totalMovies}
                  <span className="ml-1 text-xs font-normal text-[#8D95A5]">
                    部
                  </span>
                </div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-[#121622] p-3.5">
                <span className="text-[11px] text-[#7E8696]">平均综合分</span>
                <div className="mt-1 font-mono text-2xl font-bold text-[#E5A93C]">
                  {person.stats.avgConsensus > 0
                    ? person.stats.avgConsensus.toFixed(1)
                    : "—"}
                </div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-[#121622] p-3.5">
                <span className="text-[11px] text-[#7E8696]">最高遗珠指数</span>
                <div className="mt-1 font-mono text-2xl font-bold text-[#2DD4BF]">
                  {person.stats.maxHiddenGem || "—"}
                </div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-[#121622] p-3.5">
                <span className="text-[11px] text-[#7E8696]">年份跨度</span>
                <div className="mt-1 font-mono text-sm font-semibold text-[#CBD5E1] pt-1.5">
                  {person.stats.yearSpan}
                </div>
              </div>
            </div>
          </div>

          {person.stats.topGenres.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/8 pt-4 text-xs">
              <span className="text-[#7E8696]">代表类型标签：</span>
              {person.stats.topGenres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[#D6D3CB]"
                >
                  {genre}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Filmography Role Tabs & Poster Wall */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRoleTab("all")}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                  roleTab === "all"
                    ? "bg-[#E5A93C] text-[#090A0D]"
                    : "bg-white/[0.04] text-[#A1A7B5] hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                全部作品 ({person.allMovies.length})
              </button>
              {person.directedMovies.length > 0 && (
                <button
                  type="button"
                  onClick={() => setRoleTab("director")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    roleTab === "director"
                      ? "bg-[#E5A93C] text-[#090A0D]"
                      : "bg-white/[0.04] text-[#A1A7B5] hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <Clapperboard className="h-3.5 w-3.5" />
                  执导作品 ({person.directedMovies.length})
                </button>
              )}
              {person.actedMovies.length > 0 && (
                <button
                  type="button"
                  onClick={() => setRoleTab("actor")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    roleTab === "actor"
                      ? "bg-[#E5A93C] text-[#090A0D]"
                      : "bg-white/[0.04] text-[#A1A7B5] hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  参演作品 ({person.actedMovies.length})
                </button>
              )}
            </div>

            <span className="text-xs text-[#7E8696]">
              点击任意电影展开五平台雷达详情
            </span>
          </div>

          {displayedMovies.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {displayedMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  watchlistEntry={watchlist.entries[movie.id]}
                  onSelect={(m) => setSelectedMovie(m)}
                  onToggleWatchlist={watchlist.toggleWant}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/8 bg-[#10131C] px-6 py-16 text-center">
              <Film className="mx-auto mb-3 h-9 w-9 text-[#697082]" />
              <p className="text-base font-medium text-[#F5F2EB]">
                站内精选库暂未收录「{person.name}」的更多影片
              </p>
              <p className="mt-1 text-xs text-[#8D95A5]">
                在首页右上角配置 TMDB Key 后，可自动拉取该影人的全网完整作品列表。
              </p>
              <Link
                href="/"
                className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#E5A93C] px-4 py-2 text-xs font-semibold text-[#090A0D]"
              >
                返回影探大厅继续发现
              </Link>
            </div>
          )}
        </section>

        {/* Collaborator Exploration Graph */}
        {person.collaborators.length > 0 && (
          <section className="rounded-3xl border border-white/10 bg-[#0E121B]/95 p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#E5A93C]" />
                <h2 className="text-sm font-semibold text-[#F5F2EB]">
                  合作过的导演与搭档 · 继续沿影人图谱漫游
                </h2>
              </div>
              <span className="text-[11px] text-[#7E8696]">
                点击任意影人查看其作品
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {person.collaborators.map((collab) => {
                const av = getPersonAvatarStyle(collab.name);
                return (
                  <Link
                    key={`${collab.role}-${collab.name}`}
                    href={`/person/${encodeURIComponent(collab.name)}?role=${collab.role}`}
                    className="group inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#131826] px-3 py-2 text-xs transition-all hover:border-[#E5A93C]/45 hover:bg-[#192033]"
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border bg-gradient-to-br text-[10px] font-semibold ${av.bg} ${av.ring}`}
                    >
                      {av.initials}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium text-[#F5F2EB] group-hover:text-[#F5D082]">
                          {collab.name}
                        </span>
                        <span className="text-[10px] text-[#7E8696]">
                          {collab.role === "director" ? "导演" : "演员"}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#8D95A5]">
                        合作《{collab.sampleMovieTitle}》
                        {collab.sharedCount > 1
                          ? `等 ${collab.sharedCount} 部`
                          : ""}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Detail Modal inside Person Page */}
      <MovieDetailModal
        movie={selectedMovie}
        similarMovies={similarMovies}
        watchlistEntry={
          selectedMovie ? watchlist.entries[selectedMovie.id] : undefined
        }
        filmCountMap={filmCountMap}
        onClose={() => setSelectedMovie(null)}
        onSelectMovie={(m) => setSelectedMovie(m)}
        onSelectPerson={(nextName, nextRole) => {
          setSelectedMovie(null);
          router.push(
            `/person/${encodeURIComponent(nextName)}?role=${nextRole}`
          );
        }}
        onUpsertWatchlist={watchlist.upsertEntry}
        onRemoveWatchlist={watchlist.removeEntry}
      />
    </div>
  );
}
