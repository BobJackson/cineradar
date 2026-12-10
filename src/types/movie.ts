export type PlatformKey =
  | "douban"
  | "imdb"
  | "rottenTomatoes"
  | "tmdb"
  | "metacritic";

export interface PlatformScore {
  /** Native value: 0-10 for douban/imdb/tmdb, 0-100 for rottenTomatoes/metacritic */
  value: number | null;
  /** Human readable vote count or review count, e.g. "42.8万" or "315K" */
  votes?: string;
  /** Raw numeric vote count when known */
  voteCount?: number;
  /** Whether this score came from live external API or curated baseline */
  source?: "live" | "curated";
  /** External link when available */
  url?: string;
}

export interface MultiPlatformRatings {
  douban: PlatformScore;
  imdb: PlatformScore;
  rottenTomatoes: PlatformScore;
  tmdb: PlatformScore;
  metacritic: PlatformScore;
}

export type PosterMotif =
  | "moonlight"
  | "neon-rain"
  | "stairs"
  | "horizon"
  | "eclipse"
  | "window"
  | "curtain"
  | "fog-coast"
  | "prism"
  | "flame"
  | "vinyl"
  | "spiral"
  | "bridge"
  | "monolith"
  | "waves"
  | "forest";

export interface PosterPalette {
  bg: string;
  surface: string;
  accent: string;
  secondary: string;
  glow: string;
}

export type RegionGroup =
  | "华语"
  | "日本"
  | "韩国"
  | "欧洲"
  | "北美"
  | "其他地区";

export type DivergenceLevel = "consensus" | "moderate" | "polarizing";

export type DiscoveryBadge = "hidden-gem" | "polarizing" | "consensus" | "critic-darling";

export type TrailerProvider = "bilibili" | "youtube" | "vimeo";
export type TrailerType = "official" | "trailer" | "teaser" | "clip" | "featurette";

export interface TrailerCandidate {
  provider: TrailerProvider;
  videoId: string;
  /** Optional Bilibili cid for faster direct player initialization */
  cid?: number;
  title: string;
  /** Duration in seconds when known */
  durationSec?: number;
  /** Language tag such as "zh", "en", "ja", "ko" */
  language?: string;
  official?: boolean;
  type?: TrailerType;
  /** Resolution such as 1080 or 2160 */
  resolution?: number;
  /** Play/view count tiebreaker */
  views?: number;
  /** ISO timestamp tiebreaker */
  publishedAt?: string;
}

export interface MovieTrailer {
  provider: TrailerProvider;
  videoId: string;
  cid?: number;
  title: string;
  duration?: string;
  label: string;
  official: boolean;
  type: TrailerType;
  watchUrl: string;
  embedUrl: string;
  /** How many candidate trailers were evaluated before keeping only this single best one */
  dedupedFromCount: number;
}

export type PersonRole = "director" | "actor";

export interface PersonCredit {
  name: string;
  role: PersonRole;
  character?: string;
  profileUrl?: string | null;
  tmdbPersonId?: number;
}

export interface PersonCollaborator {
  name: string;
  role: PersonRole;
  sharedCount: number;
  sampleMovieTitle: string;
}

export interface PersonFilmography {
  name: string;
  roles: PersonRole[];
  profileUrl?: string | null;
  biography?: string;
  directedMovies: EnrichedMovie[];
  actedMovies: EnrichedMovie[];
  allMovies: EnrichedMovie[];
  collaborators: PersonCollaborator[];
  stats: {
    totalMovies: number;
    directedCount: number;
    actedCount: number;
    avgConsensus: number;
    maxHiddenGem: number;
    topGenres: string[];
    yearSpan: string;
  };
  source: "curated" | "tmdb" | "hybrid";
}

export interface MovieBase {
  id: string;
  tmdbId?: number;
  imdbId?: string;
  title: string;
  originalTitle: string;
  year: number;
  runtime: number; // minutes
  region: RegionGroup;
  countries: string[];
  languages: string[];
  genres: string[];
  director: string;
  directorMembers?: PersonCredit[];
  cast: string[];
  castMembers?: PersonCredit[];
  tagline: string;
  synopsis: string;
  curatorNote: string;
  watchContext: string; // e.g., "深夜独处 · 微醺观影"
  moods: string[];
  awards: string[];
  /** Mainstream exposure index 1-100 (lower = rarer / more underseen) */
  exposureIndex: number;
  ratings: MultiPlatformRatings;
  posterUrl?: string | null;
  backdropUrl?: string | null;
  /** Strictly a single winning official trailer (multiple candidates are deduplicated to 1) */
  trailer?: MovieTrailer | null;
  palette: PosterPalette;
  motif: PosterMotif;
  dataOrigin: "curated" | "tmdb" | "tmdb+omdb";
  featured?: boolean;
}

export interface ComputedMetrics {
  /** Weighted multi-platform consensus score on 0-10 scale */
  consensusScore: number;
  /** Number of platforms with valid scores */
  platformCount: number;
  /** Standard deviation across normalized 0-10 platform scores */
  divergenceIndex: number;
  divergenceLevel: DivergenceLevel;
  /** Short editorial explanation of platform agreement or clash */
  divergenceInsight: string;
  /** Douban minus IMDb (positive = East Asian audience rates higher) */
  eastWestGap: number | null;
  /** Critics (RT/MTC avg) minus Audience (Douban/IMDb/TMDB avg) on 0-10 scale */
  criticAudienceGap: number | null;
  /** 0-100 score prioritizing high quality + low mainstream exposure */
  hiddenGemScore: number;
  /** Normalized 0-100 values for radar visualization */
  normalizedRatings: Record<PlatformKey, number | null>;
  /** Primary discovery badge */
  primaryBadge: DiscoveryBadge;
  /** Secondary badges */
  badges: DiscoveryBadge[];
}

export interface EnrichedMovie extends MovieBase {
  metrics: ComputedMetrics;
}

export type DiscoveryTab =
  | "discover"
  | "collections"
  | "atlas"
  | "hidden-gems"
  | "polarizing"
  | "festivals"
  | "hall-of-fame"
  | "watchlist";

export interface CollectionFilmEntry {
  movieId: string;
  /** Curatorial reason this specific film belongs in this themed screening pathway */
  essayNote: string;
  /** Optional pacing/chapter tag, e.g. "开篇定调" / "情绪高潮" / "余韵收尾" */
  chapterLabel?: string;
}

export interface CuratedCollection {
  slug: string;
  issueNumber: string; // e.g., "NO. 01"
  title: string;
  englishTitle: string;
  tagline: string;
  editorialIntro: string;
  curatorName: string;
  accentColor: string;
  glowColor: string;
  tags: string[];
  entries: CollectionFilmEntry[];
}

export type FestivalSlug =
  | "cannes"
  | "oscar"
  | "berlin"
  | "venice"
  | "golden-horse"
  | "canon";

export interface FestivalDefinition {
  slug: FestivalSlug;
  name: string;
  englishName: string;
  location: string;
  foundedYear: number;
  topPrize: string;
  description: string;
  accentColor: string;
  glowColor: string;
  /** Keywords used to match a movie's `awards` entries cleanly */
  keywords: string[];
}

export type SortOption =
  | "hidden-gem"
  | "consensus"
  | "divergence"
  | "douban"
  | "imdb"
  | "newest";

export interface FilterState {
  query: string;
  genre: string;
  region: string;
  decade: string;
  minScore: number;
  sortBy: SortOption;
  person: string;
  personRole: "all" | PersonRole;
}

export interface WatchlistEntry {
  movieId: string;
  status: "want" | "watched";
  userRating?: number; // 1-5 stars
  note?: string;
  updatedAt: number;
  snapshot?: {
    title: string;
    originalTitle: string;
    year: number;
    director: string;
    region: RegionGroup;
    genres: string[];
    consensusScore: number;
    posterUrl?: string | null;
    palette: PosterPalette;
    motif: PosterMotif;
  };
}

export interface ApiMoviesResponse {
  movies: EnrichedMovie[];
  source: "curated" | "tmdb" | "hybrid";
  tmdbConfigured: boolean;
  omdbConfigured: boolean;
  total: number;
  notice?: string;
}

export interface SyncRunInfo {
  id: number;
  source: string;
  status: string;
  fetchedCount: number;
  upsertedCount: number;
  message: string;
  createdAt: string;
}

export interface DbStatusSummary {
  engine: string;
  dbPath: string;
  totalMovies: number;
  curatedCount: number;
  syncedCount: number;
  genreCounts: Record<string, number>;
  lastSyncRuns: SyncRunInfo[];
}

export interface ApiStatusResponse {
  tmdbConfigured: boolean;
  omdbConfigured: boolean;
  tmdbLiveReachable: boolean;
  mode: "curated" | "tmdb" | "tmdb+omdb";
  curatedCount: number;
  message: string;
  db?: DbStatusSummary;
}
