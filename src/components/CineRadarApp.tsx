"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clapperboard,
  Compass,
  Database,
  Dices,
  Flame,
  Globe2,
  Loader2,
  Radar,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { RESOLVED_COLLECTIONS } from "@/data/collections";
import {
  ALL_DECADES,
  ALL_GENRES,
  ALL_REGIONS,
} from "@/data/curated-movies";
import { CinemaFilmTimeline } from "@/components/CinemaFilmTimeline";
import { CuratedCollectionCard } from "@/components/CuratedCollectionCard";
import { DataSourceModal } from "@/components/DataSourceModal";
import { FestivalHonorSection } from "@/components/FestivalHonorSection";
import { GemScatterRadar } from "@/components/GemScatterRadar";
import { HeroSpotlight } from "@/components/HeroSpotlight";
import { MovieCard } from "@/components/MovieCard";
import { MovieDetailModal } from "@/components/MovieDetailModal";
import { MoviePoster } from "@/components/MoviePoster";
import { PolarizingClashCard } from "@/components/PolarizingClashCard";
import { WorldCinemaAtlas } from "@/components/WorldCinemaAtlas";
import { useWatchlist } from "@/hooks/useWatchlist";
import { IS_STATIC_EXPORT } from "@/lib/assets";
import { filterAndSortMovies } from "@/lib/filter";
import {
  buildPersonFilmography,
  getFeaturedPeople,
  getPersonAvatarStyle,
  getPersonFilmCountMap,
  movieMatchesPerson,
} from "@/lib/people";
import { getSimilarMovies } from "@/lib/scoring";
import {
  ApiMoviesResponse,
  ApiStatusResponse,
  DiscoveryTab,
  EnrichedMovie,
  FestivalSlug,
  FilterState,
  PersonRole,
  SortOption,
} from "@/types/movie";

const KEY_TMDB_STORAGE = "cineradar.tmdb_token.v1";
const KEY_OMDB_STORAGE = "cineradar.omdb_key.v1";

const keyListeners = new Set<() => void>();
let cachedKeysSnapshot = { tmdb: "", omdb: "" };
let cachedKeysRaw = "";

function emitKeysChange() {
  for (const listener of keyListeners) listener();
}

function subscribeKeys(listener: () => void) {
  keyListeners.add(listener);
  return () => {
    keyListeners.delete(listener);
  };
}

function getKeysSnapshot() {
  if (typeof window === "undefined") return cachedKeysSnapshot;
  try {
    const tmdb = window.localStorage.getItem(KEY_TMDB_STORAGE) || "";
    const omdb = window.localStorage.getItem(KEY_OMDB_STORAGE) || "";
    const raw = `${tmdb}\0${omdb}`;
    if (raw !== cachedKeysRaw) {
      cachedKeysRaw = raw;
      cachedKeysSnapshot = { tmdb, omdb };
    }
    return cachedKeysSnapshot;
  } catch {
    return cachedKeysSnapshot;
  }
}

const EMPTY_KEYS = { tmdb: "", omdb: "" };
function getKeysServerSnapshot() {
  return EMPTY_KEYS;
}

const DEFAULT_FILTERS: FilterState = {
  query: "",
  genre: "全部类型",
  region: "全部地区",
  decade: "全部年代",
  minScore: 0,
  sortBy: "hidden-gem",
  person: "",
  personRole: "all",
};

const QUICK_MOOD_CHIPS = [
  { label: "深夜治愈", query: "治愈" },
  { label: "极致烧脑", query: "烧脑" },
  { label: "后劲极大", query: "后劲" },
  { label: "戛纳获奖", query: "戛纳" },
  { label: "悬疑反转", query: "反转" },
  { label: "长镜头美学", query: "长镜头" },
];

interface CineRadarAppProps {
  initialMovies: EnrichedMovie[];
  initialStatus: ApiStatusResponse;
  initialPerson?: string;
  initialPersonRole?: "all" | PersonRole;
  initialTab?: DiscoveryTab;
  initialFestival?: FestivalSlug;
}

export function CineRadarApp({
  initialMovies,
  initialStatus,
  initialPerson = "",
  initialPersonRole = "all",
  initialTab = "discover",
  initialFestival = "cannes",
}: CineRadarAppProps) {
  const [movies, setMovies] = useState<EnrichedMovie[]>(() =>
    initialPerson
      ? initialMovies.filter((m) =>
          movieMatchesPerson(m, initialPerson, initialPersonRole)
        )
      : initialMovies
  );
  const [status, setStatus] = useState<ApiStatusResponse>(initialStatus);
  const [sourceTag, setSourceTag] = useState<ApiMoviesResponse["source"]>(
    initialStatus.tmdbConfigured ? "hybrid" : "curated"
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<DiscoveryTab>(initialTab);
  const [activeFestivalSlug, setActiveFestivalSlug] =
    useState<FestivalSlug>(initialFestival);
  const [polarFilter, setPolarFilter] = useState<
    "all" | "audience" | "east" | "critic"
  >("all");
  const [watchlistFilter, setWatchlistFilter] = useState<
    "all" | "want" | "watched"
  >("all");
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    person: initialPerson,
    personRole: initialPersonRole,
  });
  const [heroIdx, setHeroIdx] = useState(0);

  const [selectedMovie, setSelectedMovie] = useState<EnrichedMovie | null>(null);
  const [autoPlayTrailer, setAutoPlayTrailer] = useState(false);
  const [loadingLiveDetail, setLoadingLiveDetail] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(35);
  const [blindBoxToast, setBlindBoxToast] = useState<string | null>(null);
  const [lastBlindId, setLastBlindId] = useState<string | null>(null);

  const [configOpen, setConfigOpen] = useState(false);
  const storedKeys = useSyncExternalStore(
    subscribeKeys,
    getKeysSnapshot,
    getKeysServerSnapshot
  );
  const tmdbToken = storedKeys.tmdb;
  const omdbKey = storedKeys.omdb;

  const searchInputRef = useRef<HTMLInputElement>(null);
  const watchlist = useWatchlist();

  // Keyboard shortcut: Cmd+K or / to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const buildAuthHeaders = useCallback(
    (overrideTmdb?: string, overrideOmdb?: string): Record<string, string> => {
      const t = overrideTmdb !== undefined ? overrideTmdb : tmdbToken;
      const o = overrideOmdb !== undefined ? overrideOmdb : omdbKey;
      const h: Record<string, string> = {};
      if (t) h["x-tmdb-token"] = t;
      if (o) h["x-omdb-key"] = o;
      return h;
    },
    [tmdbToken, omdbKey]
  );

  const fetchMoviesFromApi = useCallback(
    async (
      currentFilters: FilterState,
      tab: DiscoveryTab,
      overrideTmdb?: string,
      overrideOmdb?: string
    ) => {
      if (IS_STATIC_EXPORT) {
        const filtered = filterAndSortMovies(initialMovies, currentFilters);
        setMovies(filtered);
        setSourceTag("curated");
        setNotice(null);
        return;
      }
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (currentFilters.query.trim()) {
          params.set("q", currentFilters.query.trim());
        }
        if (currentFilters.person.trim()) {
          params.set("person", currentFilters.person.trim());
          if (currentFilters.personRole !== "all") {
            params.set("personRole", currentFilters.personRole);
          }
        }
        if (currentFilters.genre !== "全部类型") {
          params.set("genre", currentFilters.genre);
        }
        if (currentFilters.region !== "全部地区") {
          params.set("region", currentFilters.region);
        }
        if (currentFilters.decade !== "全部年代") {
          params.set("decade", currentFilters.decade);
        }
        if (currentFilters.minScore > 0) {
          params.set("minScore", String(currentFilters.minScore));
        }
        params.set("sortBy", currentFilters.sortBy);
        params.set("mode", tab === "hidden-gems" ? "hidden-gems" : "discover");

        const res = await fetch(`/api/movies?${params.toString()}`, {
          headers: buildAuthHeaders(overrideTmdb, overrideOmdb),
        });
        if (!res.ok) return;
        const data = (await res.json()) as ApiMoviesResponse;
        setMovies(data.movies);
        setSourceTag(data.source);
        setNotice(data.notice || null);
      } catch {
        setNotice("实时数据同步遇到波动，当前展示本地精选影库。");
      } finally {
        setLoading(false);
      }
    },
    [buildAuthHeaders, initialMovies]
  );

  // Sync with backend when query or keys change (debounced for typing)
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (!tmdbToken && !initialStatus.tmdbConfigured) {
        return;
      }
    }

    const timer = setTimeout(() => {
      void fetchMoviesFromApi(filters, activeTab);
    }, filters.query ? 260 : 80);

    return () => clearTimeout(timer);
  }, [
    filters,
    activeTab,
    tmdbToken,
    omdbKey,
    initialStatus.tmdbConfigured,
    fetchMoviesFromApi,
  ]);

  const handleSaveKeys = async (nextTmdb: string, nextOmdb: string) => {
    try {
      if (nextTmdb) {
        window.localStorage.setItem(KEY_TMDB_STORAGE, nextTmdb);
      } else {
        window.localStorage.removeItem(KEY_TMDB_STORAGE);
      }
      if (nextOmdb) {
        window.localStorage.setItem(KEY_OMDB_STORAGE, nextOmdb);
      } else {
        window.localStorage.removeItem(KEY_OMDB_STORAGE);
      }
    } catch {
      // ignore
    }
    emitKeysChange();

    if (IS_STATIC_EXPORT) {
      await fetchMoviesFromApi(filters, activeTab);
      return;
    }

    try {
      const res = await fetch("/api/status", {
        headers: buildAuthHeaders(nextTmdb, nextOmdb),
      });
      if (res.ok) {
        const nextStatus = (await res.json()) as ApiStatusResponse;
        setStatus(nextStatus);
      }
    } catch {
      // ignore
    }

    await fetchMoviesFromApi(filters, activeTab, nextTmdb, nextOmdb);
  };

  const handleSelectMovie = useCallback(
    async (movie: EnrichedMovie, playTrailer = false) => {
      setAutoPlayTrailer(playTrailer);
      setSelectedMovie(movie);
      // If TMDB or OMDb is active, enrich movie detail on the fly
      if (
        !IS_STATIC_EXPORT &&
        (movie.id.startsWith("tmdb-") ||
          tmdbToken ||
          omdbKey ||
          status.tmdbConfigured)
      ) {
        setLoadingLiveDetail(true);
        try {
          const res = await fetch(`/api/movies/${movie.id}`, {
            headers: buildAuthHeaders(),
          });
          if (res.ok) {
            const data = (await res.json()) as { movie?: EnrichedMovie };
            if (data.movie) {
              setSelectedMovie(data.movie);
            }
          }
        } catch {
          // keep baseline detail
        } finally {
          setLoadingLiveDetail(false);
        }
      }
    },
    [buildAuthHeaders, omdbKey, status.tmdbConfigured, tmdbToken]
  );

  // Featured spotlight pool
  const featuredMovies = useMemo(() => {
    const picked = initialMovies.filter((m) => m.featured);
    return picked.length > 0 ? picked : initialMovies.slice(0, 4);
  }, [initialMovies]);

  // Tab-derived views
  const hiddenGemList = useMemo(() => {
    return [...movies]
      .filter((m) => m.metrics.consensusScore >= 7.4)
      .sort((a, b) => b.metrics.hiddenGemScore - a.metrics.hiddenGemScore);
  }, [movies]);

  const polarizingList = useMemo(() => {
    const base = [...movies]
      .filter((m) => m.metrics.platformCount >= 2)
      .sort((a, b) => b.metrics.divergenceIndex - a.metrics.divergenceIndex);

    if (polarFilter === "audience") {
      return [...base]
        .filter(
          (m) =>
            m.metrics.criticAudienceGap !== null &&
            m.metrics.criticAudienceGap <= -0.8
        )
        .sort(
          (a, b) =>
            (a.metrics.criticAudienceGap ?? 0) -
            (b.metrics.criticAudienceGap ?? 0)
        );
    }
    if (polarFilter === "east") {
      return [...base]
        .filter(
          (m) => m.metrics.eastWestGap !== null && m.metrics.eastWestGap >= 0.8
        )
        .sort(
          (a, b) =>
            (b.metrics.eastWestGap ?? 0) - (a.metrics.eastWestGap ?? 0)
        );
    }
    if (polarFilter === "critic") {
      return [...base]
        .filter(
          (m) =>
            m.metrics.criticAudienceGap !== null &&
            m.metrics.criticAudienceGap >= 0.8
        )
        .sort(
          (a, b) =>
            (b.metrics.criticAudienceGap ?? 0) -
            (a.metrics.criticAudienceGap ?? 0)
        );
    }
    return base.slice(0, 20);
  }, [movies, polarFilter]);

  const hallOfFameList = useMemo(() => {
    return [...movies]
      .filter(
        (m) =>
          m.metrics.consensusScore >= 8.2 && m.metrics.divergenceIndex <= 0.75
      )
      .sort((a, b) => b.metrics.consensusScore - a.metrics.consensusScore);
  }, [movies]);

  const displayedMovies = useMemo(() => {
    if (activeTab === "hidden-gems") return hiddenGemList;
    if (activeTab === "hall-of-fame") return hallOfFameList;
    return movies;
  }, [activeTab, hiddenGemList, hallOfFameList, movies]);

  const pagedMovies = useMemo(
    () => displayedMovies.slice(0, visibleLimit),
    [displayedMovies, visibleLimit]
  );
  const hasMoreMovies = displayedMovies.length > visibleLimit;

  // Blind box picker
  const handleBlindBox = useCallback(() => {
    const pool = (displayedMovies.length > 0 ? displayedMovies : initialMovies).filter(
      (m) => m.metrics.consensusScore >= 7.7 && m.id !== lastBlindId
    );
    const unseen = pool.filter(
      (m) => watchlist.entries[m.id]?.status !== "watched"
    );
    const candidates = unseen.length > 0 ? unseen : pool;
    if (candidates.length === 0) return;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    setLastBlindId(chosen.id);
    setBlindBoxToast(
      `盲盒命中《${chosen.title}》· 综合 ${chosen.metrics.consensusScore.toFixed(1)} · 遗珠指数 ${chosen.metrics.hiddenGemScore}`
    );
    void handleSelectMovie(chosen);
  }, [displayedMovies, initialMovies, lastBlindId, watchlist.entries, handleSelectMovie]);

  useEffect(() => {
    if (!blindBoxToast) return;
    const t = setTimeout(() => setBlindBoxToast(null), 4500);
    return () => clearTimeout(t);
  }, [blindBoxToast]);

  const similarMovies = useMemo(() => {
    if (!selectedMovie) return [];
    const pool = movies.length >= 6 ? movies : initialMovies;
    return getSimilarMovies(selectedMovie, pool, 4);
  }, [selectedMovie, movies, initialMovies]);

  const filmCountMap = useMemo(() => {
    const merged = new Map<string, EnrichedMovie>();
    for (const m of initialMovies) merged.set(m.id, m);
    for (const m of movies) merged.set(m.id, m);
    return getPersonFilmCountMap(Array.from(merged.values()));
  }, [initialMovies, movies]);

  const featuredPeople = useMemo(
    () => getFeaturedPeople(initialMovies),
    [initialMovies]
  );

  const activePersonProfile = useMemo(() => {
    if (!filters.person.trim()) return null;
    const merged = new Map<string, EnrichedMovie>();
    for (const m of initialMovies) merged.set(m.id, m);
    for (const m of movies) merged.set(m.id, m);
    return buildPersonFilmography(filters.person, Array.from(merged.values()));
  }, [filters.person, initialMovies, movies]);

  const handleSelectPersonFilter = useCallback(
    (name: string, role: "all" | PersonRole = "all") => {
      setSelectedMovie(null);
      setActiveTab("discover");
      setFilters((prev) => ({
        ...DEFAULT_FILTERS,
        sortBy: prev.sortBy,
        person: name,
        personRole: role,
      }));
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    []
  );

  const hasActiveFilters =
    filters.query !== "" ||
    filters.person !== "" ||
    filters.genre !== "全部类型" ||
    filters.region !== "全部地区" ||
    filters.decade !== "全部年代" ||
    filters.minScore > 0;

  // Watchlist movies mapped from entries
  const watchlistMovieItems = useMemo(() => {
    const byId = new Map<string, EnrichedMovie>();
    for (const m of initialMovies) byId.set(m.id, m);
    for (const m of movies) byId.set(m.id, m);

    return watchlist.allEntries
      .filter((e) =>
        watchlistFilter === "all" ? true : e.status === watchlistFilter
      )
      .map((entry) => ({
        entry,
        movie: byId.get(entry.movieId) ?? null,
      }));
  }, [watchlist.allEntries, watchlistFilter, initialMovies, movies]);

  // User taste profile from watchlist
  const tasteSummary = useMemo(() => {
    const genreCounts = new Map<string, number>();
    let scoreSum = 0;
    let scoreN = 0;

    for (const entry of watchlist.allEntries) {
      if (entry.snapshot) {
        scoreSum += entry.snapshot.consensusScore;
        scoreN += 1;
        for (const g of entry.snapshot.genres) {
          genreCounts.set(g, (genreCounts.get(g) ?? 0) + 1);
        }
      }
    }
    const topGenres = Array.from(genreCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([g]) => g);

    return {
      topGenres,
      avgScore: scoreN > 0 ? (scoreSum / scoreN).toFixed(1) : "—",
    };
  }, [watchlist.allEntries]);

  const tabs: {
    id: DiscoveryTab;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
  }[] = [
    {
      id: "discover",
      label: "综合发掘",
      icon: <Compass className="h-4 w-4" />,
    },
    {
      id: "collections",
      label: "策展专题",
      icon: <BookOpen className="h-4 w-4" />,
      badge: `${RESOLVED_COLLECTIONS.length}期`,
    },
    {
      id: "atlas",
      label: "世界影图",
      icon: <Globe2 className="h-4 w-4" />,
      badge: "胶片轴",
    },
    {
      id: "hidden-gems",
      label: "冷门遗珠榜",
      icon: <Sparkles className="h-4 w-4" />,
      badge: "雷达",
    },
    {
      id: "polarizing",
      label: "口碑分歧雷达",
      icon: <Flame className="h-4 w-4" />,
    },
    {
      id: "festivals",
      label: "电影节荣誉",
      icon: <Trophy className="h-4 w-4" />,
    },
    {
      id: "hall-of-fame",
      label: "全网共识殿堂",
      icon: <Award className="h-4 w-4" />,
    },
    {
      id: "watchlist",
      label: "我的片单",
      icon: <Bookmark className="h-4 w-4" />,
      badge: watchlist.hydrated && watchlist.count > 0 ? watchlist.count : undefined,
    },
  ];

  const showFilterToolbar =
    activeTab !== "watchlist" &&
    activeTab !== "collections" &&
    activeTab !== "atlas" &&
    activeTab !== "festivals";

  const activeFeaturedMovie = featuredMovies[heroIdx] ?? featuredMovies[0];

  return (
    <div className="relative min-h-screen pb-24">
      {/* Sticky Glassmorphic Cinema Topbar */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#08090C]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveTab("discover");
              setFilters(DEFAULT_FILTERS);
            }}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5A93C]/40 bg-gradient-to-br from-[#E5A93C]/25 to-[#E5A93C]/5 text-[#E5A93C] shadow-inner transition-transform group-hover:scale-105">
              <Radar className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-editorial text-lg font-bold tracking-tight text-[#F7F4ED]">
                  影探雷达
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#E5A93C] uppercase">
                  CineRadar
                </span>
              </div>
              <p className="hidden text-[10px] text-[#7E8696] sm:block">
                多平台评分雷达 · 发掘全网高分冷门好电影
              </p>
            </div>
          </button>

          {/* Search bar */}
          <div className="order-3 w-full sm:order-2 sm:w-auto sm:flex-1 sm:max-w-md lg:max-w-lg">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#697082]" />
              <input
                ref={searchInputRef}
                type="text"
                value={filters.query}
                onChange={(e) => {
                  const val = e.target.value;
                  setFilters((prev) => ({ ...prev, query: val }));
                  if (
                    activeTab === "watchlist" ||
                    activeTab === "collections" ||
                    activeTab === "atlas" ||
                    activeTab === "festivals"
                  ) {
                    setActiveTab("discover");
                  }
                }}
                placeholder={
                  status.tmdbConfigured
                    ? "搜索全网电影、导演、标签或心情（已连通 TMDB）…"
                    : "搜索片名、导演、演员或心情（如：烧脑 / 治愈 / 戛纳）…"
                }
                className="w-full rounded-xl border border-white/10 bg-[#11141D] py-2 pl-10 pr-16 text-xs text-[#F5F2EB] placeholder:text-[#636B7E] transition-all focus:border-[#E5A93C]/50 focus:bg-[#141824] focus:outline-none sm:text-sm"
              />
              {filters.query ? (
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, query: "" }))}
                  aria-label="清空搜索"
                  className="absolute right-3 rounded-md p-1 text-[#8D95A5] hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-3 hidden rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#697082] sm:inline">
                  ⌘K
                </kbd>
              )}
            </div>
          </div>

          {/* Right actions */}
          <div className="order-2 flex items-center gap-2 sm:order-3">
            <button
              type="button"
              onClick={handleBlindBox}
              title="从高分好片池随机抽一部"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-3 py-2 text-xs font-medium text-[#5EEAD4] transition-all hover:bg-[#2DD4BF]/20"
            >
              <Dices className="h-3.5 w-3.5" />
              <span className="hidden md:inline">随机抽片</span>
            </button>

            <button
              type="button"
              onClick={() => setConfigOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#D6D3CB] transition-all hover:border-white/25 hover:bg-white/[0.08]"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  status.tmdbConfigured ? "bg-[#2CB67D]" : "bg-[#E5A93C]"
                }`}
              />
              <Database className="h-3.5 w-3.5 text-[#8D95A5]" />
              <span className="hidden sm:inline">
                {IS_STATIC_EXPORT
                  ? `静态展馆 · ${status.curatedCount}部`
                  : status.tmdbConfigured
                    ? `TMDB + SQLite (${status.curatedCount})`
                    : `SQLite · ${status.curatedCount}部`}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl space-y-8 px-4 pt-6 sm:px-6 lg:px-8">
        {/* Blind-box toast */}
        {blindBoxToast && (
          <div className="animate-blindbox flex items-center justify-between rounded-2xl border border-[#2DD4BF]/40 bg-[#0D211F] px-4 py-2.5 text-xs text-[#99F6E4]">
            <span className="flex items-center gap-2">
              <Dices className="h-4 w-4 text-[#2DD4BF]" />
              {blindBoxToast}
            </span>
            <button
              type="button"
              onClick={() => setBlindBoxToast(null)}
              className="text-[#5EEAD4] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Hero Spotlight (shown on Discover tab when not actively searching or filtering by person) */}
        {activeTab === "discover" &&
          !filters.query &&
          !filters.person &&
          activeFeaturedMovie && (
            <HeroSpotlight
              featuredMovies={featuredMovies}
              activeIndex={heroIdx}
              onChangeIndex={setHeroIdx}
              onSelectMovie={(m) => void handleSelectMovie(m, false)}
              onPlayTrailer={(m) => void handleSelectMovie(m, true)}
              onSelectDirector={(dirName) =>
                handleSelectPersonFilter(dirName, "director")
              }
              onBlindBox={handleBlindBox}
              isInWatchlist={Boolean(watchlist.entries[activeFeaturedMovie.id])}
              onToggleWatchlist={watchlist.toggleWant}
            />
          )}

        {/* Active Person Focus Banner when filtering by Director / Actor */}
        {activePersonProfile && activeTab !== "watchlist" && (
          <section className="animate-cinema-in overflow-hidden rounded-3xl border border-[#E5A93C]/30 bg-gradient-to-r from-[#1D160A]/90 via-[#111520] to-[#0E1118] p-5 sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                {(() => {
                  const av = getPersonAvatarStyle(activePersonProfile.name);
                  return (
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br font-editorial text-lg font-semibold ${av.bg} ${av.ring}`}
                    >
                      {av.initials}
                    </div>
                  );
                })()}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E5A93C]/18 px-2.5 py-0.5 text-[11px] font-medium text-[#F5D082]">
                      <Users className="h-3 w-3" />
                      按影人浏览作品
                    </span>
                    <span className="font-mono text-xs text-[#A1A7B5]">
                      平均综合分{" "}
                      <strong className="text-[#E5A93C]">
                        {activePersonProfile.stats.avgConsensus > 0
                          ? activePersonProfile.stats.avgConsensus.toFixed(1)
                          : "—"}
                      </strong>
                    </span>
                    <span className="font-mono text-xs text-[#A1A7B5]">
                      共 {activePersonProfile.stats.totalMovies} 部
                    </span>
                  </div>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#F7F4ED] sm:text-3xl">
                    {activePersonProfile.name}
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Role filter toggle */}
                <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-black/35 p-1">
                  {[
                    {
                      id: "all" as const,
                      label: `全部 (${activePersonProfile.allMovies.length})`,
                    },
                    ...(activePersonProfile.directedMovies.length > 0
                      ? [
                          {
                            id: "director" as const,
                            label: `执导 (${activePersonProfile.directedMovies.length})`,
                          },
                        ]
                      : []),
                    ...(activePersonProfile.actedMovies.length > 0
                      ? [
                          {
                            id: "actor" as const,
                            label: `参演 (${activePersonProfile.actedMovies.length})`,
                          },
                        ]
                      : []),
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setFilters((prev) => ({ ...prev, personRole: opt.id }))
                      }
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                        filters.personRole === opt.id
                          ? "bg-[#E5A93C] text-[#090A0D]"
                          : "text-[#A1A7B5] hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <Link
                  href={`/person/${encodeURIComponent(activePersonProfile.name)}${
                    filters.personRole !== "all"
                      ? `?role=${filters.personRole}`
                      : ""
                  }`}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#E5A93C]/40 bg-[#E5A93C]/12 px-3.5 py-2 text-xs font-medium text-[#F5D082] transition-colors hover:bg-[#E5A93C]/22"
                >
                  完整影人档案与合作图谱
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      person: "",
                      personRole: "all",
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-white/[0.05] px-3 py-2 text-xs text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                  清除影人
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Discovery Channel Tabs */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-3">
            <nav
              aria-label="发掘频道切换"
              className="flex flex-wrap items-center gap-1.5"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                      active
                        ? "bg-[#E5A93C] text-[#090A0D] shadow-lg shadow-[#E5A93C]/20"
                        : "bg-white/[0.04] text-[#A1A7B5] hover:bg-white/[0.08] hover:text-[#F5F2EB]"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    {tab.badge !== undefined && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                          active
                            ? "bg-black/20 text-[#090A0D]"
                            : "bg-white/10 text-[#CBD5E1]"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Live data status indicator */}
            <div className="flex items-center gap-2 text-xs text-[#7E8696]">
              {loading && (
                <span className="inline-flex items-center gap-1 text-[#E5A93C]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  检索中…
                </span>
              )}
              <span>
                {sourceTag === "tmdb"
                  ? "TMDB 全网实时结果"
                  : sourceTag === "hybrid"
                    ? "TMDB 实时 + 严选融合"
                    : "五平台基准片库"}
              </span>
              <span className="font-mono text-[#CBD5E1]">
                · {displayedMovies.length} 部
              </span>
            </div>
          </div>

          {notice && (
            <div className="rounded-xl border border-[#E5A93C]/25 bg-[#E5A93C]/8 px-4 py-2 text-xs text-[#F2C97D]">
              {notice}
            </div>
          )}

          {/* Filter Toolbar (for discovery/hidden-gems/hall-of-fame/polarizing) */}
          {showFilterToolbar && (
            <div className="space-y-3 rounded-2xl border border-white/8 bg-[#0E1118]/90 p-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8D95A5]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#E5A93C]" />
                  多维筛选
                </span>

                {/* Genre */}
                <select
                  aria-label="按类型筛选"
                  value={filters.genre}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, genre: e.target.value }))
                  }
                  className="rounded-xl border border-white/10 bg-[#141824] px-3 py-1.5 text-xs text-[#E6E2D8] focus:border-[#E5A93C]/50 focus:outline-none"
                >
                  {ALL_GENRES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>

                {/* Region */}
                <select
                  aria-label="按地区筛选"
                  value={filters.region}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, region: e.target.value }))
                  }
                  className="rounded-xl border border-white/10 bg-[#141824] px-3 py-1.5 text-xs text-[#E6E2D8] focus:border-[#E5A93C]/50 focus:outline-none"
                >
                  {ALL_REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>

                {/* Decade */}
                <select
                  aria-label="按年代筛选"
                  value={filters.decade}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, decade: e.target.value }))
                  }
                  className="rounded-xl border border-white/10 bg-[#141824] px-3 py-1.5 text-xs text-[#E6E2D8] focus:border-[#E5A93C]/50 focus:outline-none"
                >
                  {ALL_DECADES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>

                {/* Minimum Consensus Score */}
                <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#141824] p-1">
                  {[
                    { label: "全部口碑", val: 0 },
                    { label: "≥7.8", val: 7.8 },
                    { label: "≥8.2", val: 8.2 },
                    { label: "≥8.6", val: 8.6 },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() =>
                        setFilters((prev) => ({ ...prev, minScore: opt.val }))
                      }
                      className={`rounded-lg px-2 py-1 font-mono text-[11px] transition-colors ${
                        filters.minScore === opt.val
                          ? "bg-[#E5A93C]/25 text-[#F5D082]"
                          : "text-[#8D95A5] hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Sort */}
                {activeTab === "discover" && (
                  <select
                    aria-label="排序方式"
                    value={filters.sortBy}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        sortBy: e.target.value as SortOption,
                      }))
                    }
                    className="ml-auto rounded-xl border border-white/10 bg-[#141824] px-3 py-1.5 text-xs text-[#F2C97D] focus:border-[#E5A93C]/50 focus:outline-none"
                  >
                    <option value="hidden-gem">按遗珠指数优先</option>
                    <option value="consensus">按全网综合分最高</option>
                    <option value="divergence">按口碑分歧度最大</option>
                    <option value="douban">按豆瓣评分最高</option>
                    <option value="imdb">按 IMDb 评分最高</option>
                    <option value="newest">按最新上映年份</option>
                  </select>
                )}

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="inline-flex items-center gap-1 rounded-xl border border-white/10 px-2.5 py-1.5 text-xs text-[#A1A7B5] hover:border-white/25 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    重置
                  </button>
                )}
              </div>

              {/* Quick mood tags & featured directors/actors */}
              <div className="space-y-2 border-t border-white/6 pt-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[11px] text-[#697082]">
                    快捷灵感：
                  </span>
                  {QUICK_MOOD_CHIPS.map((chip) => {
                    const active = filters.query === chip.query;
                    return (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() =>
                          setFilters((prev) => ({
                            ...prev,
                            query: active ? "" : chip.query,
                          }))
                        }
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] transition-all ${
                          active
                            ? "border-[#E5A93C]/55 bg-[#E5A93C]/18 text-[#F5D082]"
                            : "border-white/8 bg-white/[0.03] text-[#9BA2B2] hover:border-white/20 hover:text-white"
                        }`}
                      >
                        #{chip.label}
                      </button>
                    );
                  })}
                </div>

                {featuredPeople.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 inline-flex items-center gap-1 text-[11px] text-[#697082]">
                      <Clapperboard className="h-3 w-3 text-[#E5A93C]" />
                      热门影人：
                    </span>
                    {featuredPeople.map((p) => {
                      const active = filters.person === p.name;
                      return (
                        <button
                          key={`${p.role}-${p.name}`}
                          type="button"
                          onClick={() =>
                            active
                              ? setFilters((prev) => ({
                                  ...prev,
                                  person: "",
                                  personRole: "all",
                                }))
                              : handleSelectPersonFilter(p.name, p.role)
                          }
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] transition-all ${
                            active
                              ? "border-[#2DD4BF]/55 bg-[#2DD4BF]/18 text-[#99F6E4]"
                              : "border-white/8 bg-white/[0.03] text-[#B6BCC9] hover:border-[#E5A93C]/40 hover:text-[#F5D082]"
                          }`}
                        >
                          <span>{p.name}</span>
                          <span className="text-[9px] opacity-65">
                            {p.role === "director" ? "导" : "演"}·{p.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* TAB: EDITORIAL CURATED COLLECTIONS */}
        {activeTab === "collections" && (
          <section className="space-y-6 animate-cinema-in">
            <div className="rounded-3xl border border-[#E5A93C]/25 bg-gradient-to-r from-[#1D160A]/85 via-[#10141E] to-[#0E1118] p-6 sm:p-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#F5D082] uppercase">
                <BookOpen className="h-4 w-4" />
                <span>Editorial Pathways · 影探编辑部策展专题</span>
              </div>
              <h2 className="mt-1.5 font-editorial text-2xl font-semibold text-[#F7F4ED] sm:text-3xl">
                像翻阅独立电影期刊一样，按主题与情绪系统刷片
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#A1A7B5] sm:text-sm">
                每一期专题均由编辑部编排推荐放映顺位、撰写逐片入选导读，并自动联动你的「已看过」片单记录实时集邮进度。
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {RESOLVED_COLLECTIONS.map((col) => (
                <CuratedCollectionCard
                  key={col.slug}
                  collection={col}
                  watchlistEntries={watchlist.entries}
                />
              ))}
            </div>
          </section>
        )}

        {/* TAB: WORLD CINEMA ATLAS + 1950–2026 FILMSTRIP TIMELINE */}
        {activeTab === "atlas" && (
          <div className="space-y-8 animate-cinema-in">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9BA2B2]">
              <span>
                点选伊朗、北欧、阿根廷、墨西哥、日本、中国台湾等 17 个影史坐标，并向下横向拖拽 1950–2026 胶片时间轴
              </span>
              <Link
                href="/atlas"
                className="inline-flex items-center gap-1 rounded-xl border border-[#E5A93C]/35 bg-[#E5A93C]/10 px-3 py-1.5 font-medium text-[#F5D082] transition-colors hover:bg-[#E5A93C]/20"
              >
                打开独立影图展馆页
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <WorldCinemaAtlas
              watchlistEntries={watchlist.entries}
              onSelectMovie={(m, playTrailer) =>
                void handleSelectMovie(m, Boolean(playTrailer))
              }
              onToggleWatchlist={watchlist.toggleWant}
            />

            <CinemaFilmTimeline
              onSelectMovie={(m) => void handleSelectMovie(m, false)}
            />
          </div>
        )}

        {/* TAB: FILM FESTIVAL HONORS WALL */}
        {activeTab === "festivals" && (
          <FestivalHonorSection
            activeSlug={activeFestivalSlug}
            onChangeSlug={setActiveFestivalSlug}
            watchlistEntries={watchlist.entries}
            onSelectMovie={(m) => void handleSelectMovie(m, false)}
            onToggleWatchlist={watchlist.toggleWant}
          />
        )}

        {/* TAB 1: HIDDEN GEMS SCATTER + RANKED GRID */}
        {activeTab === "hidden-gems" && (
          <section className="space-y-6 animate-cinema-in">
            <GemScatterRadar
              movies={movies}
              onSelectMovie={handleSelectMovie}
            />

            <div>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#F7F4ED]">
                    冷门遗珠排行榜
                  </h2>
                  <p className="mt-0.5 text-xs text-[#8D95A5]">
                    综合考量五平台口碑、主流曝光稀缺度与电影节口碑背书，过滤大众热片、专挖高分宝藏。
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {pagedMovies.map((movie, idx) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    rank={idx + 1}
                    watchlistEntry={watchlist.entries[movie.id]}
                    onSelect={handleSelectMovie}
                    onToggleWatchlist={watchlist.toggleWant}
                  />
                ))}
              </div>

              {hasMoreMovies && (
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + 35)}
                    className="rounded-xl border border-[#E5A93C]/40 bg-[#E5A93C]/12 px-5 py-2.5 text-xs font-semibold text-[#F5D082] transition-all hover:bg-[#E5A93C]/22"
                  >
                    加载更多遗珠（剩余 {displayedMovies.length - visibleLimit} 部）
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleLimit(displayedMovies.length)}
                    className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
                  >
                    全部展开
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 2: POLARIZING CLASH RADAR */}
        {activeTab === "polarizing" && (
          <section className="space-y-5 animate-cinema-in">
            <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[#C084FC]/25 bg-gradient-to-r from-[#1A1026]/80 via-[#11131C] to-[#0E1118] p-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D8B4FE]">
                  <Flame className="h-4 w-4" />
                  <span>口碑分歧雷达 · 为什么同一部电影评价两极？</span>
                </div>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#F7F4ED]">
                  东西方观众温差 & 影评人 vs 大众对决
                </h2>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#A1A7B5]">
                  单一平台分数常常骗人：有些影史神作被西方影评人打低分却被千万观众封神（如《蝴蝶效应》《后天》《触不可及》），也有作品在影评人圈封神却让大众两极分化。按豆瓣、IMDb、烂番茄与 Metacritic 标准差（σ）呈现最精彩的跨平台分歧对决。
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-black/35 p-1">
                {[
                  { id: "all" as const, label: "全部分歧榜" },
                  { id: "audience" as const, label: "观众封神 · 影评低估" },
                  { id: "east" as const, label: "东亚更爱 (豆瓣领先)" },
                  { id: "critic" as const, label: "影评人狂推 (作者美学)" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPolarFilter(opt.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      polarFilter === opt.id
                        ? "bg-[#C084FC] text-[#090A0D]"
                        : "text-[#A1A7B5] hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {polarizingList.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {polarizingList.map((movie) => (
                  <PolarizingClashCard
                    key={movie.id}
                    movie={movie}
                    onSelect={handleSelectMovie}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/8 bg-[#10131C] py-16 text-center text-sm text-[#8D95A5]">
                当前筛选条件下暂无显著分歧影片，试试重置筛选条件吧。
              </div>
            )}
          </section>
        )}

        {/* TAB 3: HALL OF FAME / UNIVERSAL ACCLAIM */}
        {activeTab === "hall-of-fame" && (
          <section className="space-y-5 animate-cinema-in">
            <div className="rounded-2xl border border-[#E5A93C]/25 bg-gradient-to-r from-[#21190A]/80 via-[#12131A] to-[#0E1118] p-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5D082]">
                <Award className="h-4 w-4" />
                <span>全网共识殿堂 · Universal Acclaim</span>
              </div>
              <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#F7F4ED]">
                跨文化零踩雷 · 五平台共同认证的影史高分
              </h2>
              <p className="mt-1 text-xs text-[#A1A7B5]">
                同时满足全网综合分 ≥ 8.2 且平台标准差 σ ≤ 0.75：无论豆瓣影迷、海外观众还是严苛影评人都高度认可。
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {pagedMovies.map((movie, idx) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  rank={idx + 1}
                  watchlistEntry={watchlist.entries[movie.id]}
                  onSelect={handleSelectMovie}
                  onToggleWatchlist={watchlist.toggleWant}
                />
              ))}
            </div>

            {hasMoreMovies && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + 35)}
                  className="rounded-xl border border-[#E5A93C]/40 bg-[#E5A93C]/12 px-5 py-2.5 text-xs font-semibold text-[#F5D082] transition-all hover:bg-[#E5A93C]/22"
                >
                  加载更多共识佳作（剩余 {displayedMovies.length - visibleLimit} 部）
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleLimit(displayedMovies.length)}
                  className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
                >
                  全部展开
                </button>
              </div>
            )}
          </section>
        )}

        {/* TAB 4: MAIN DISCOVERY GRID */}
        {activeTab === "discover" && (
          <section className="space-y-8 animate-cinema-in">
            {/* Editorial Curated Collections Preview Strip (only when unfiltered on Discover) */}
            {!hasActiveFilters && (
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-[#E5A93C] uppercase">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Editorial Pathways · 本期推荐策展</span>
                    </div>
                    <h2 className="mt-0.5 font-editorial text-xl font-semibold text-[#F7F4ED] sm:text-2xl">
                      编辑部主题策展专题
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveTab("atlas")}
                      className="inline-flex items-center gap-1 text-[#A1A7B5] transition-colors hover:text-[#F5D082]"
                    >
                      <Globe2 className="h-3.5 w-3.5 text-[#E5A93C]" />
                      世界电影地理版图 &amp; 胶片轴
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("festivals")}
                      className="inline-flex items-center gap-1 text-[#A1A7B5] transition-colors hover:text-[#F5D082]"
                    >
                      <Trophy className="h-3.5 w-3.5 text-[#E5A93C]" />
                      浏览电影节荣誉墙
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("collections")}
                      className="inline-flex items-center gap-1 font-medium text-[#E5A93C] hover:underline"
                    >
                      查看全部 {RESOLVED_COLLECTIONS.length} 期专题
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {RESOLVED_COLLECTIONS.slice(0, 3).map((col) => (
                    <CuratedCollectionCard
                      key={col.slug}
                      collection={col}
                      watchlistEntries={watchlist.entries}
                      compact
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-[#F7F4ED]">
                  {filters.person
                    ? `${filters.person} 的${
                        filters.personRole === "director"
                          ? "执导"
                          : filters.personRole === "actor"
                            ? "参演"
                            : "相关"
                      }电影`
                    : filters.query
                      ? `「${filters.query}」的全网发掘结果`
                      : "全网高分电影发掘池"}
                </h2>
                <span className="text-xs text-[#7E8696]">
                  点击任意电影卡片，展开五维评分雷达与影探笔记
                </span>
              </div>

            {displayedMovies.length > 0 ? (
              <>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {pagedMovies.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      watchlistEntry={watchlist.entries[movie.id]}
                      onSelect={handleSelectMovie}
                      onToggleWatchlist={watchlist.toggleWant}
                    />
                  ))}
                </div>

                {hasMoreMovies && (
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((prev) => prev + 35)}
                      className="rounded-xl border border-[#E5A93C]/40 bg-[#E5A93C]/12 px-5 py-2.5 text-xs font-semibold text-[#F5D082] transition-all hover:bg-[#E5A93C]/22"
                    >
                      加载更多影片（已展示 {pagedMovies.length} / {displayedMovies.length} 部）
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleLimit(displayedMovies.length)}
                      className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
                    >
                      全部展开
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-white/8 bg-[#10131C] px-6 py-16 text-center">
                <Radar className="mb-3 h-10 w-10 text-[#697082]" />
                <p className="text-base font-medium text-[#F5F2EB]">
                  没有找到符合当前条件的影片
                </p>
                <p className="mt-1 max-w-md text-xs text-[#8D95A5]">
                  {status.tmdbConfigured
                    ? "可以尝试更换关键词或放宽口碑与年代筛选。"
                    : `当前在 ${status.curatedCount} 部内置严选片库中筛选；在右上角配置免费 TMDB Key 即可解锁全网百万部电影实时搜索。`}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="rounded-xl bg-[#E5A93C] px-4 py-2 text-xs font-semibold text-[#090A0D]"
                  >
                    重置全部筛选
                  </button>
                  {!status.tmdbConfigured && (
                    <button
                      type="button"
                      onClick={() => setConfigOpen(true)}
                      className="rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs text-[#E6E2D8] hover:bg-white/10"
                    >
                      配置 TMDB 实时搜索
                    </button>
                  )}
                </div>
              </div>
            )}
            </div>
          </section>
        )}

        {/* TAB 5: PERSONAL WATCHLIST & TASTE PROFILE */}
        {activeTab === "watchlist" && (
          <section className="space-y-6 animate-cinema-in">
            {/* Taste profile banner */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#10141E] p-5 sm:grid-cols-4">
              <div>
                <span className="text-[11px] text-[#7E8696]">收藏总数</span>
                <div className="mt-1 font-mono text-2xl font-bold text-[#F5F2EB]">
                  {watchlist.count}
                  <span className="ml-1.5 text-xs font-normal text-[#8D95A5]">
                    部（想看 {watchlist.wantCount} · 已看 {watchlist.watchedCount}）
                  </span>
                </div>
              </div>
              <div>
                <span className="text-[11px] text-[#7E8696]">片单平均综合分</span>
                <div className="mt-1 font-mono text-2xl font-bold text-[#E5A93C]">
                  {tasteSummary.avgScore}
                </div>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[11px] text-[#7E8696]">你的观影偏好基因</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {tasteSummary.topGenres.length > 0 ? (
                    tasteSummary.topGenres.map((g) => (
                      <span
                        key={g}
                        className="rounded-lg border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-2.5 py-1 text-xs text-[#5EEAD4]"
                      >
                        偏好 · {g}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-[#697082]">
                      收藏几部想看或看过的电影，这里会自动总结你的审美偏好
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#10141E] p-1">
                {[
                  { id: "all" as const, label: `全部 (${watchlist.count})` },
                  { id: "want" as const, label: `想看 (${watchlist.wantCount})` },
                  {
                    id: "watched" as const,
                    label: `已看过 (${watchlist.watchedCount})`,
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWatchlistFilter(opt.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      watchlistFilter === opt.id
                        ? "bg-[#E5A93C] text-[#090A0D]"
                        : "text-[#A1A7B5] hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {watchlistMovieItems.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {watchlistMovieItems.map(({ entry, movie }) => {
                  const snap = entry.snapshot;
                  if (!snap) return null;
                  return (
                    <div
                      key={entry.movieId}
                      className="flex gap-4 rounded-2xl border border-white/10 bg-[#111520] p-4 transition-all hover:border-[#E5A93C]/35"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (movie) void handleSelectMovie(movie);
                        }}
                        className="h-32 w-22 shrink-0 overflow-hidden rounded-xl border border-white/10"
                      >
                        <MoviePoster
                          title={snap.title}
                          originalTitle={snap.originalTitle}
                          director={snap.director}
                          year={snap.year}
                          region={snap.region}
                          posterUrl={movie?.posterUrl ?? snap.posterUrl}
                          palette={snap.palette}
                          motif={snap.motif}
                          variant="compact"
                          className="h-full w-full"
                        />
                      </button>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (movie) void handleSelectMovie(movie);
                              }}
                              className="text-left text-base font-semibold text-[#F5F2EB] hover:text-[#F2C97D]"
                            >
                              {snap.title}
                            </button>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                                entry.status === "watched"
                                  ? "bg-[#2CB67D]/15 text-[#6EE7B7]"
                                  : "bg-[#E5A93C]/15 text-[#F5D082]"
                              }`}
                            >
                              {entry.status === "watched" ? "已看过" : "想看"}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#8D95A5]">
                            {snap.year} · {snap.director} · 综合{" "}
                            <span className="font-mono text-[#E5A93C]">
                              {snap.consensusScore.toFixed(1)}
                            </span>
                          </p>
                          {entry.userRating && (
                            <div className="mt-1.5 flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`h-3.5 w-3.5 ${
                                    s <= (entry.userRating ?? 0)
                                      ? "fill-[#E5A93C] text-[#E5A93C]"
                                      : "text-white/20"
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                          {entry.note && (
                            <p className="mt-2 line-clamp-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-xs text-[#CBD5E1]">
                              “{entry.note}”
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between text-xs">
                          {movie && (
                            <button
                              type="button"
                              onClick={() =>
                                watchlist.upsertEntry(movie, {
                                  status:
                                    entry.status === "watched"
                                      ? "want"
                                      : "watched",
                                })
                              }
                              className="inline-flex items-center gap-1 text-[#A1A7B5] hover:text-[#F5F2EB]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              切换为{entry.status === "watched" ? "想看" : "已看过"}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => watchlist.removeEntry(entry.movieId)}
                            className="text-[#7E8696] hover:text-rose-400"
                          >
                            移除
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-white/8 bg-[#10131C] px-6 py-16 text-center">
                <Bookmark className="mb-3 h-9 w-9 text-[#697082]" />
                <p className="text-base font-medium text-[#F5F2EB]">
                  你的观影清单还是空的
                </p>
                <p className="mt-1 text-xs text-[#8D95A5]">
                  在发掘大厅或冷门遗珠榜里点击海报右上角的书签，即可收藏到浏览器本地片单。
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("hidden-gems")}
                  className="mt-4 rounded-xl bg-[#E5A93C] px-4 py-2 text-xs font-semibold text-[#090A0D]"
                >
                  去冷门遗珠榜逛逛
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/8 bg-[#07080B]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-[#697082] sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Radar className="h-4 w-4 text-[#E5A93C]" />
            <span className="font-medium text-[#A1A7B5]">
              影探雷达 · CineRadar
            </span>
            <span>— 多平台评分聚合与冷门好电影发掘引擎</span>
          </div>
          <div className="flex items-center gap-4">
            <span>
              {IS_STATIC_EXPORT
                ? `GitHub Pages 静态展馆 · ${status.curatedCount} 部跨国佳作`
                : `SQLite 持久化片库 · ${status.curatedCount} 部跨国佳作`}
            </span>
            <button
              type="button"
              onClick={() => setConfigOpen(true)}
              className="text-[#E5A93C] hover:underline"
            >
              配置 TMDB / OMDb 实时引擎
            </button>
          </div>
        </div>
      </footer>

      {/* Movie Detail Modal */}
      <MovieDetailModal
        movie={selectedMovie}
        similarMovies={similarMovies}
        watchlistEntry={
          selectedMovie ? watchlist.entries[selectedMovie.id] : undefined
        }
        loadingLiveDetail={loadingLiveDetail}
        autoPlayTrailer={autoPlayTrailer}
        filmCountMap={filmCountMap}
        onClose={() => {
          setSelectedMovie(null);
          setAutoPlayTrailer(false);
        }}
        onSelectMovie={(m) => {
          void handleSelectMovie(m, false);
        }}
        onSelectPerson={(name, role) => handleSelectPersonFilter(name, role)}
        onSelectFestival={(slug) => {
          setSelectedMovie(null);
          setAutoPlayTrailer(false);
          setActiveFestivalSlug(slug);
          setActiveTab("festivals");
          if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
        onUpsertWatchlist={watchlist.upsertEntry}
        onRemoveWatchlist={watchlist.removeEntry}
      />

      {/* Data Source & API Config Modal */}
      <DataSourceModal
        key={`${configOpen}-${tmdbToken}-${omdbKey}`}
        open={configOpen}
        onClose={() => setConfigOpen(false)}
        tmdbToken={tmdbToken}
        omdbKey={omdbKey}
        status={status}
        onSaveKeys={handleSaveKeys}
        onSyncComplete={async () => {
          await fetchMoviesFromApi(filters, activeTab);
          if (IS_STATIC_EXPORT) return;
          try {
            const res = await fetch("/api/status", {
              headers: buildAuthHeaders(),
            });
            if (res.ok) {
              setStatus((await res.json()) as ApiStatusResponse);
            }
          } catch {
            // ignore
          }
        }}
      />
    </div>
  );
}
