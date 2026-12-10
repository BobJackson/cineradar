import { movieMatchesPerson } from "@/lib/people";
import { EnrichedMovie, FilterState } from "@/types/movie";

/**
 * Pure client-side filtering & sorting mirroring SQLite `queryMoviesFromDb`.
 * Used when running as a static GitHub Pages export without `/api/movies`.
 */
export function filterAndSortMovies(
  pool: EnrichedMovie[],
  filters: FilterState
): EnrichedMovie[] {
  let results = [...pool];

  if (filters.region && filters.region !== "全部地区") {
    results = results.filter((m) => m.region === filters.region);
  }

  if (filters.genre && filters.genre !== "全部类型") {
    results = results.filter((m) => m.genres.includes(filters.genre));
  }

  if (filters.decade && filters.decade !== "全部年代") {
    if (filters.decade === "2020s") {
      results = results.filter((m) => m.year >= 2020);
    } else if (filters.decade === "2010s") {
      results = results.filter((m) => m.year >= 2010 && m.year <= 2019);
    } else if (filters.decade === "2000s") {
      results = results.filter((m) => m.year >= 2000 && m.year <= 2009);
    } else if (filters.decade === "1990s") {
      results = results.filter((m) => m.year >= 1990 && m.year <= 1999);
    } else if (filters.decade === "经典老片(<1990)") {
      results = results.filter((m) => m.year < 1990);
    }
  }

  if (filters.minScore && filters.minScore > 0) {
    results = results.filter((m) => m.metrics.consensusScore >= filters.minScore);
  }

  if (filters.person?.trim()) {
    results = results.filter((m) =>
      movieMatchesPerson(m, filters.person.trim(), filters.personRole ?? "all")
    );
  }

  if (filters.query?.trim()) {
    const q = filters.query.trim().toLowerCase();
    results = results.filter((m) => {
      const hay = [
        m.title,
        m.originalTitle,
        m.director,
        ...m.cast,
        ...m.genres,
        ...m.countries,
        ...m.moods,
        ...m.awards,
        m.tagline,
        m.curatorNote,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  results.sort((a, b) => {
    switch (filters.sortBy) {
      case "consensus":
        return (
          b.metrics.consensusScore - a.metrics.consensusScore ||
          b.metrics.hiddenGemScore - a.metrics.hiddenGemScore
        );
      case "divergence":
        return (
          b.metrics.divergenceIndex - a.metrics.divergenceIndex ||
          b.metrics.consensusScore - a.metrics.consensusScore
        );
      case "douban":
        return (
          (b.ratings.douban.value ?? 0) - (a.ratings.douban.value ?? 0) ||
          b.metrics.consensusScore - a.metrics.consensusScore
        );
      case "imdb":
        return (
          (b.ratings.imdb.value ?? 0) - (a.ratings.imdb.value ?? 0) ||
          b.metrics.consensusScore - a.metrics.consensusScore
        );
      case "newest":
        return (
          b.year - a.year ||
          b.metrics.consensusScore - a.metrics.consensusScore
        );
      case "hidden-gem":
      default:
        return (
          b.metrics.hiddenGemScore - a.metrics.hiddenGemScore ||
          b.metrics.consensusScore - a.metrics.consensusScore
        );
    }
  });

  return results;
}
