"use client";

import { useCallback, useSyncExternalStore } from "react";
import { EnrichedMovie, WatchlistEntry } from "@/types/movie";

const STORAGE_KEY = "cineradar.watchlist.v1";
const EMPTY_ENTRIES: Record<string, WatchlistEntry> = {};

let cachedRaw: string | null | undefined;
let cachedParsed: Record<string, WatchlistEntry> = EMPTY_ENTRIES;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedRaw = undefined;
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getSnapshot(): Record<string, WatchlistEntry> {
  if (typeof window === "undefined") return EMPTY_ENTRIES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw
      ? (JSON.parse(raw) as Record<string, WatchlistEntry>)
      : EMPTY_ENTRIES;
    return cachedParsed;
  } catch {
    return EMPTY_ENTRIES;
  }
}

function getServerSnapshot(): Record<string, WatchlistEntry> {
  return EMPTY_ENTRIES;
}

function writeStore(next: Record<string, WatchlistEntry>) {
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = next;
  } catch {
    cachedParsed = next;
  }
  emitChange();
}

export function useWatchlist() {
  const entries = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const toggleWant = useCallback((movie: EnrichedMovie) => {
    const current = getSnapshot();
    const next = { ...current };
    if (next[movie.id]) {
      delete next[movie.id];
    } else {
      next[movie.id] = {
        movieId: movie.id,
        status: "want",
        updatedAt: Date.now(),
        snapshot: {
          title: movie.title,
          originalTitle: movie.originalTitle,
          year: movie.year,
          director: movie.director,
          region: movie.region,
          genres: movie.genres,
          consensusScore: movie.metrics.consensusScore,
          posterUrl: movie.posterUrl,
          palette: movie.palette,
          motif: movie.motif,
        },
      };
    }
    writeStore(next);
  }, []);

  const upsertEntry = useCallback(
    (
      movie: EnrichedMovie,
      patch: Partial<Pick<WatchlistEntry, "status" | "userRating" | "note">>
    ) => {
      const current = getSnapshot();
      const prev = current[movie.id];
      const next: Record<string, WatchlistEntry> = {
        ...current,
        [movie.id]: {
          movieId: movie.id,
          status: patch.status ?? prev?.status ?? "want",
          userRating:
            patch.userRating !== undefined ? patch.userRating : prev?.userRating,
          note: patch.note !== undefined ? patch.note : prev?.note,
          updatedAt: Date.now(),
          snapshot: {
            title: movie.title,
            originalTitle: movie.originalTitle,
            year: movie.year,
            director: movie.director,
            region: movie.region,
            genres: movie.genres,
            consensusScore: movie.metrics.consensusScore,
            posterUrl: movie.posterUrl,
            palette: movie.palette,
            motif: movie.motif,
          },
        },
      };
      writeStore(next);
    },
    []
  );

  const removeEntry = useCallback((movieId: string) => {
    const current = getSnapshot();
    const next = { ...current };
    delete next[movieId];
    writeStore(next);
  }, []);

  const allEntries = Object.values(entries).sort(
    (a, b) => b.updatedAt - a.updatedAt
  );

  return {
    entries,
    allEntries,
    hydrated,
    count: allEntries.length,
    wantCount: allEntries.filter((e) => e.status === "want").length,
    watchedCount: allEntries.filter((e) => e.status === "watched").length,
    toggleWant,
    upsertEntry,
    removeEntry,
  };
}
