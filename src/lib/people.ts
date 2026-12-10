import { CURATED_MOVIES } from "@/data/curated-movies";
import {
  EnrichedMovie,
  PersonCollaborator,
  PersonCredit,
  PersonFilmography,
  PersonRole,
} from "@/types/movie";

export function parseDirectorNames(director: string): string[] {
  return director
    .split(/[/、,&]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && s !== "点击详情加载主创" && s !== "未知导演");
}

export function getDirectorCredits(movie: EnrichedMovie): PersonCredit[] {
  if (movie.directorMembers && movie.directorMembers.length > 0) {
    return movie.directorMembers;
  }
  return parseDirectorNames(movie.director).map((name) => ({
    name,
    role: "director" as const,
  }));
}

export function getCastCredits(movie: EnrichedMovie): PersonCredit[] {
  if (movie.castMembers && movie.castMembers.length > 0) {
    return movie.castMembers;
  }
  return movie.cast
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({
      name,
      role: "actor" as const,
    }));
}

export function movieMatchesPerson(
  movie: EnrichedMovie,
  personName: string,
  role: "all" | PersonRole = "all"
): boolean {
  const target = personName.trim().toLowerCase();
  if (!target) return true;

  const directors = getDirectorCredits(movie).map((d) => d.name.toLowerCase());
  const actors = getCastCredits(movie).map((a) => a.name.toLowerCase());

  const isDirector = directors.some((d) => d === target || d.includes(target));
  const isActor = actors.some((a) => a === target || a.includes(target));

  if (role === "director") return isDirector;
  if (role === "actor") return isActor;
  return isDirector || isActor;
}

export function getPersonFilmCountMap(
  movies: EnrichedMovie[] = CURATED_MOVIES
): Map<string, number> {
  const counts = new Map<string, Set<string>>();

  const add = (name: string, movieId: string) => {
    const key = name.trim();
    if (!key) return;
    let set = counts.get(key);
    if (!set) {
      set = new Set<string>();
      counts.set(key, set);
    }
    set.add(movieId);
  };

  for (const movie of movies) {
    for (const d of getDirectorCredits(movie)) {
      add(d.name, movie.id);
    }
    for (const a of getCastCredits(movie)) {
      add(a.name, movie.id);
    }
  }

  const result = new Map<string, number>();
  for (const [k, set] of counts.entries()) {
    result.set(k, set.size);
  }
  return result;
}

export function buildPersonFilmography(
  rawName: string,
  pool: EnrichedMovie[] = CURATED_MOVIES,
  meta?: {
    profileUrl?: string | null;
    biography?: string;
    source?: "curated" | "tmdb" | "hybrid";
  }
): PersonFilmography {
  const name = rawName.trim();
  const normalizedTarget = name.toLowerCase();

  const directedMovies: EnrichedMovie[] = [];
  const actedMovies: EnrichedMovie[] = [];
  const seenAll = new Map<string, EnrichedMovie>();

  for (const movie of pool) {
    const directors = getDirectorCredits(movie).map((d) =>
      d.name.toLowerCase()
    );
    const actors = getCastCredits(movie).map((a) => a.name.toLowerCase());

    const isDir = directors.some(
      (d) => d === normalizedTarget || d.includes(normalizedTarget)
    );
    const isAct = actors.some(
      (a) => a === normalizedTarget || a.includes(normalizedTarget)
    );

    if (isDir) {
      directedMovies.push(movie);
      seenAll.set(movie.id, movie);
    }
    if (isAct) {
      actedMovies.push(movie);
      seenAll.set(movie.id, movie);
    }
  }

  const sortMovies = (arr: EnrichedMovie[]) =>
    [...arr].sort(
      (a, b) =>
        b.metrics.consensusScore - a.metrics.consensusScore || b.year - a.year
    );

  const sortedDirected = sortMovies(directedMovies);
  const sortedActed = sortMovies(actedMovies);
  const allMovies = sortMovies(Array.from(seenAll.values()));

  const roles: PersonRole[] = [];
  if (sortedDirected.length > 0) roles.push("director");
  if (sortedActed.length > 0) roles.push("actor");

  // Collaborators across matched movies
  const collabMap = new Map<
    string,
    { role: PersonRole; count: number; sampleMovieTitle: string }
  >();
  for (const movie of allMovies) {
    for (const d of getDirectorCredits(movie)) {
      if (d.name.toLowerCase() === normalizedTarget) continue;
      const prev = collabMap.get(d.name);
      collabMap.set(d.name, {
        role: "director",
        count: (prev?.count ?? 0) + 1,
        sampleMovieTitle: prev?.sampleMovieTitle ?? movie.title,
      });
    }
    for (const a of getCastCredits(movie)) {
      if (a.name.toLowerCase() === normalizedTarget) continue;
      const prev = collabMap.get(a.name);
      if (!prev) {
        collabMap.set(a.name, {
          role: "actor",
          count: 1,
          sampleMovieTitle: movie.title,
        });
      } else {
        collabMap.set(a.name, {
          ...prev,
          count: prev.count + 1,
        });
      }
    }
  }

  const collaborators: PersonCollaborator[] = Array.from(collabMap.entries())
    .map(([collabName, info]) => ({
      name: collabName,
      role: info.role,
      sharedCount: info.count,
      sampleMovieTitle: info.sampleMovieTitle,
    }))
    .sort((a, b) => {
      if (b.sharedCount !== a.sharedCount) return b.sharedCount - a.sharedCount;
      if (a.role !== b.role) return a.role === "director" ? -1 : 1;
      return a.name.localeCompare(b.name, "zh-CN");
    })
    .slice(0, 10);

  // Stats
  const avgConsensus =
    allMovies.length > 0
      ? Number(
          (
            allMovies.reduce((acc, m) => acc + m.metrics.consensusScore, 0) /
            allMovies.length
          ).toFixed(1)
        )
      : 0;
  const maxHiddenGem =
    allMovies.length > 0
      ? Math.max(...allMovies.map((m) => m.metrics.hiddenGemScore))
      : 0;

  const genreCounts = new Map<string, number>();
  for (const movie of allMovies) {
    for (const g of movie.genres) {
      genreCounts.set(g, (genreCounts.get(g) ?? 0) + 1);
    }
  }
  const topGenres = Array.from(genreCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([g]) => g);

  const years = allMovies.map((m) => m.year).filter((y) => y > 1900);
  const minYear = years.length > 0 ? Math.min(...years) : null;
  const maxYear = years.length > 0 ? Math.max(...years) : null;
  const yearSpan =
    minYear && maxYear
      ? minYear === maxYear
        ? String(minYear)
        : `${minYear} — ${maxYear}`
      : "—";

  return {
    name,
    roles,
    profileUrl: meta?.profileUrl ?? null,
    biography: meta?.biography,
    directedMovies: sortedDirected,
    actedMovies: sortedActed,
    allMovies,
    collaborators,
    stats: {
      totalMovies: allMovies.length,
      directedCount: sortedDirected.length,
      actedCount: sortedActed.length,
      avgConsensus,
      maxHiddenGem,
      topGenres,
      yearSpan,
    },
    source: meta?.source ?? "curated",
  };
}

export function getPersonAvatarStyle(name: string): {
  initials: string;
  bg: string;
  ring: string;
} {
  const clean = name.trim();
  const hasCjk = /[\u4e00-\u9fff]/.test(clean);
  let initials = clean.slice(0, 2);
  if (hasCjk) {
    if (clean.includes("·")) {
      const parts = clean.split("·").filter(Boolean);
      initials = (parts[parts.length - 1] || clean).slice(0, 1);
    } else if (clean.length === 2) {
      initials = clean;
    } else {
      initials = clean.slice(0, 1);
    }
  } else {
    const parts = clean.split(/\s+/).filter(Boolean);
    initials =
      parts.length >= 2
        ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
        : clean.slice(0, 2).toUpperCase();
  }

  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }

  const swatches = [
    { bg: "from-[#E5A93C]/30 to-[#78350F]/45", ring: "border-[#E5A93C]/45 text-[#F7DC9F]" },
    { bg: "from-[#2DD4BF]/30 to-[#115E59]/45", ring: "border-[#2DD4BF]/40 text-[#99F6E4]" },
    { bg: "from-[#C084FC]/30 to-[#581C87]/45", ring: "border-[#C084FC]/40 text-[#E9D5FF]" },
    { bg: "from-[#38BDF8]/30 to-[#0C4A6E]/45", ring: "border-[#38BDF8]/40 text-[#BAE6FD]" },
    { bg: "from-[#FB7185]/30 to-[#881337]/45", ring: "border-[#FB7185]/40 text-[#FECDD3]" },
    { bg: "from-[#34D399]/30 to-[#065F46]/45", ring: "border-[#34D399]/40 text-[#A7F3D0]" },
  ];
  const pick = swatches[hash % swatches.length];

  return {
    initials,
    bg: pick.bg,
    ring: pick.ring,
  };
}

export function getFeaturedPeople(
  movies: EnrichedMovie[] = CURATED_MOVIES
): { name: string; role: PersonRole; count: number }[] {
  const dirCounts = new Map<string, number>();
  const actCounts = new Map<string, number>();

  for (const m of movies) {
    for (const d of getDirectorCredits(m)) {
      dirCounts.set(d.name, (dirCounts.get(d.name) ?? 0) + 1);
    }
    for (const a of getCastCredits(m)) {
      actCounts.set(a.name, (actCounts.get(a.name) ?? 0) + 1);
    }
  }

  const topDirs = Array.from(dirCounts.entries())
    .filter(([, c]) => c >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, role: "director" as const, count }));

  const topActs = Array.from(actCounts.entries())
    .filter(([, c]) => c >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, role: "actor" as const, count }));

  return [...topDirs, ...topActs];
}

export function getAllUniquePersonNames(
  movies: EnrichedMovie[] = CURATED_MOVIES
): string[] {
  const names = new Set<string>();
  for (const movie of movies) {
    for (const d of getDirectorCredits(movie)) {
      if (d.name.trim()) names.add(d.name.trim());
    }
    for (const a of getCastCredits(movie)) {
      if (a.name.trim()) names.add(a.name.trim());
    }
  }
  return Array.from(names);
}
