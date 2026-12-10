import {
  MovieBase,
  PosterMotif,
  PosterPalette,
  RegionGroup,
} from "@/types/movie";

const PALETTE_PRESETS: PosterPalette[] = [
  { bg: "#0D1518", surface: "#182429", accent: "#E5A93C", secondary: "#5EEAD4", glow: "rgba(229, 169, 60, 0.28)" },
  { bg: "#170C08", surface: "#2B140C", accent: "#F07B3F", secondary: "#EA5455", glow: "rgba(240, 123, 63, 0.30)" },
  { bg: "#091722", surface: "#12293B", accent: "#38BDF8", secondary: "#FBBF24", glow: "rgba(56, 189, 248, 0.28)" },
  { bg: "#12091A", surface: "#231233", accent: "#C084FC", secondary: "#F59E0B", glow: "rgba(192, 132, 252, 0.28)" },
  { bg: "#0B1611", surface: "#14261E", accent: "#34D399", secondary: "#FBBF24", glow: "rgba(52, 211, 153, 0.26)" },
  { bg: "#1A0709", surface: "#2F0E12", accent: "#E11D48", secondary: "#EAB308", glow: "rgba(225, 29, 72, 0.30)" },
  { bg: "#090D1A", surface: "#121A33", accent: "#60A5FA", secondary: "#A855F7", glow: "rgba(96, 165, 250, 0.30)" },
  { bg: "#14100C", surface: "#261E16", accent: "#D97706", secondary: "#60A5FA", glow: "rgba(217, 119, 6, 0.26)" },
];

const MOTIF_PRESETS: PosterMotif[] = [
  "moonlight",
  "neon-rain",
  "stairs",
  "horizon",
  "eclipse",
  "window",
  "curtain",
  "fog-coast",
  "prism",
  "flame",
  "vinyl",
  "spiral",
  "bridge",
  "monolith",
  "waves",
  "forest",
];

export interface CompactMovieSpec {
  id: string;
  imdbId: string;
  tmdbId?: number;
  title: string;
  originalTitle: string;
  year: number;
  runtime: number;
  region: RegionGroup;
  countries: string[];
  languages: string[];
  genres: string[];
  director: string;
  cast: string[];
  tagline: string;
  synopsis: string;
  curatorNote: string;
  watchContext: string;
  moods: string[];
  awards: string[];
  exposureIndex: number;
  /** [douban, imdb, rottenTomatoes, tmdb, metacritic] */
  scores: [number | null, number | null, number | null, number | null, number | null];
  votes?: { douban?: string; imdb?: string };
}

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 33 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function buildCuratedMovie(spec: CompactMovieSpec): MovieBase {
  const h = hashStr(spec.id);
  const [douban, imdb, rt, tmdb, mtc] = spec.scores;

  return {
    id: spec.id,
    imdbId: spec.imdbId,
    tmdbId: spec.tmdbId,
    title: spec.title,
    originalTitle: spec.originalTitle,
    year: spec.year,
    runtime: spec.runtime,
    region: spec.region,
    countries: spec.countries,
    languages: spec.languages,
    genres: spec.genres,
    director: spec.director,
    cast: spec.cast,
    tagline: spec.tagline,
    synopsis: spec.synopsis,
    curatorNote: spec.curatorNote,
    watchContext: spec.watchContext,
    moods: spec.moods,
    awards: spec.awards,
    exposureIndex: spec.exposureIndex,
    ratings: {
      douban: { value: douban, votes: spec.votes?.douban, source: "curated" },
      imdb: { value: imdb, votes: spec.votes?.imdb, source: "curated" },
      rottenTomatoes: { value: rt, source: "curated" },
      tmdb: { value: tmdb, source: "curated" },
      metacritic: { value: mtc, source: "curated" },
    },
    palette: PALETTE_PRESETS[h % PALETTE_PRESETS.length],
    motif: MOTIF_PRESETS[(h >>> 3) % MOTIF_PRESETS.length],
    dataOrigin: "curated",
  };
}
