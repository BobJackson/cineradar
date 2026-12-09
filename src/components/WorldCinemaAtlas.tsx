"use client";

import React, { useMemo, useState } from "react";
import {
  geoGraticule10,
  geoNaturalEarth1,
  geoPath,
  type GeoPermissibleObjects,
} from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";
import {
  Compass,
  Globe2,
  MapPin,
  Play,
  Sparkles,
} from "lucide-react";
import {
  AtlasRegionId,
  RESOLVED_ATLAS_REGIONS,
  ResolvedAtlasRegion,
} from "@/data/cinema-atlas";
import { MovieCard } from "@/components/MovieCard";
import { EnrichedMovie, WatchlistEntry } from "@/types/movie";

interface WorldCinemaAtlasProps {
  watchlistEntries: Record<string, WatchlistEntry>;
  onSelectMovie: (movie: EnrichedMovie, playTrailer?: boolean) => void;
  onToggleWatchlist: (movie: EnrichedMovie) => void;
  initialRegionId?: AtlasRegionId;
}

const MAP_WIDTH = 1040;
const MAP_HEIGHT = 490;

interface CountryFeature {
  type: "Feature";
  id?: string | number;
  properties?: { name?: string };
  geometry: GeoPermissibleObjects;
}

export function WorldCinemaAtlas({
  watchlistEntries,
  onSelectMovie,
  onToggleWatchlist,
  initialRegionId = "taiwan",
}: WorldCinemaAtlasProps) {
  const [selectedRegionId, setSelectedRegionId] =
    useState<AtlasRegionId>(initialRegionId);
  const [hoveredRegionId, setHoveredRegionId] = useState<AtlasRegionId | null>(
    null
  );

  // Build ISO numeric id -> AtlasRegion lookup
  const isoToRegion = useMemo(() => {
    const map = new Map<string, ResolvedAtlasRegion>();
    for (const region of RESOLVED_ATLAS_REGIONS) {
      for (const iso of region.isoIds) {
        map.set(iso, region);
      }
    }
    return map;
  }, []);

  // Project Natural Earth 110m countries (excluding Antarctica for dramatic cinema framing)
  const { countryPaths, graticulePath, projectedPins } = useMemo(() => {
    type TopoArg = Parameters<typeof feature>[0];
    type ObjArg = Parameters<typeof feature>[1];
    const topology = worldAtlas as unknown as TopoArg & {
      objects: { countries: ObjArg };
    };
    const fc = feature(topology, topology.objects.countries) as unknown as {
      type: "FeatureCollection";
      features: CountryFeature[];
    };

    const landFeatures = fc.features.filter(
      (f: CountryFeature) => String(f.id) !== "010"
    );

    const fittedCollection = {
      type: "FeatureCollection",
      features: landFeatures,
    } as unknown as GeoPermissibleObjects;

    const projection = geoNaturalEarth1().fitExtent(
      [
        [18, 16],
        [MAP_WIDTH - 18, MAP_HEIGHT - 14],
      ],
      fittedCollection
    );

    const pathGen = geoPath(projection);
    const paths = landFeatures.map((f: CountryFeature) => ({
      id: String(f.id ?? ""),
      name: f.properties?.name || "",
      d: pathGen(f as unknown as GeoPermissibleObjects) || "",
    }));

    const grat = pathGen(geoGraticule10()) || "";

    const pins = RESOLVED_ATLAS_REGIONS.map((region) => {
      const projected = projection(region.coordinates) || [0, 0];
      return {
        region,
        x: projected[0],
        y: projected[1],
      };
    });

    return {
      countryPaths: paths,
      graticulePath: grat,
      projectedPins: pins,
    };
  }, []);

  const activeRegion =
    RESOLVED_ATLAS_REGIONS.find((r) => r.id === selectedRegionId) ??
    RESOLVED_ATLAS_REGIONS[0];

  const hoveredRegion = hoveredRegionId
    ? RESOLVED_ATLAS_REGIONS.find((r) => r.id === hoveredRegionId) ?? null
    : null;

  const previewRegion = hoveredRegion ?? activeRegion;

  return (
    <section className="space-y-6">
      {/* Main Dark-Gold World Atlas Cabinet */}
      <div className="relative overflow-hidden rounded-3xl border border-[#E5A93C]/22 bg-[#080A10] shadow-[0_32px_100px_-32px_rgba(229,169,60,0.28)]">
        {/* Top editorial bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-[#0C0F18]/90 px-5 py-4 sm:px-7">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] text-[#E5A93C] uppercase">
              <Globe2 className="h-3.5 w-3.5" />
              <span>World Cinema Atlas · 暗金世界电影地理版图</span>
            </div>
            <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#F7F4ED] sm:text-3xl">
              点亮地球上的每一束银幕微光
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#9BA2B2]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5A93C] shadow-[0_0_8px_#E5A93C]" />
              高分遗珠热区（点击版块或光点探索）
            </span>
            <span className="hidden font-mono text-[#E5A93C] sm:inline">
              {RESOLVED_ATLAS_REGIONS.length} 个影史地理版块
            </span>
          </div>
        </div>

        {/* Quick-jump iconic territory pills (instant access to 伊朗/北欧/阿根廷/日本/台湾 etc.) */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-white/6 bg-[#0A0D15]/85 px-5 py-2.5 sm:px-7">
          <span className="mr-1 shrink-0 text-[11px] text-[#697082]">
            直达影史坐标：
          </span>
          {RESOLVED_ATLAS_REGIONS.map((region) => {
            const isSelected = region.id === activeRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setSelectedRegionId(region.id)}
                onMouseEnter={() => setHoveredRegionId(region.id)}
                onMouseLeave={() => setHoveredRegionId(null)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                  isSelected
                    ? "border-[#E5A93C] bg-[#E5A93C] text-[#090A0D] shadow-md shadow-[#E5A93C]/25"
                    : "border-white/10 bg-white/[0.03] text-[#B6BCC9] hover:border-[#E5A93C]/45 hover:text-[#F5D082]"
                }`}
              >
                <span>{region.name}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isSelected ? "text-black/75" : "text-[#7E8696]"
                  }`}
                >
                  {region.movies.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive SVG Natural Earth World Map */}
        <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,#131826_0%,#080A10_68%,#05060A_100%)] px-2 py-3 sm:px-4 sm:py-5">
          {/* Ambient glow tinted by active region */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30 transition-all duration-700"
            style={{
              background: `radial-gradient(circle at 50% 48%, ${previewRegion.accentColor}33 0%, transparent 58%)`,
            }}
          />

          {/* Floating live coordinate HUD pill */}
          <div className="pointer-events-none absolute top-4 left-4 z-20 hidden rounded-2xl border border-white/12 bg-[#090C14]/85 px-3.5 py-2.5 backdrop-blur-md md:block">
            <div className="flex items-center gap-2">
              <Compass
                className="h-4 w-4"
                style={{ color: previewRegion.accentColor }}
              />
              <span className="font-editorial text-sm font-semibold text-[#F7F4ED]">
                {previewRegion.name}
              </span>
              <span className="font-mono text-[10px] text-[#8D95A5]">
                {previewRegion.cityTag}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-3 font-mono text-[11px] text-[#A1A7B5]">
              <span>
                代表作{" "}
                <strong className="text-[#F5F2EB]">
                  {previewRegion.movies.length}
                </strong>{" "}
                部
              </span>
              <span>
                均分{" "}
                <strong style={{ color: previewRegion.accentColor }}>
                  {previewRegion.avgConsensus.toFixed(1)}
                </strong>
              </span>
              <span>
                遗珠{" "}
                <strong className="text-[#2DD4BF]">
                  {previewRegion.maxHiddenGem}
                </strong>
              </span>
            </div>
          </div>

          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="mx-auto min-w-[740px] w-full h-auto select-none"
              role="img"
              aria-label="暗金交互式世界电影地理版图"
            >
              <defs>
                <filter id="goldBeaconGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle gold longitude/latitude graticule lines */}
              <path
                d={graticulePath}
                fill="none"
                stroke="rgba(229, 169, 60, 0.075)"
                strokeWidth="0.65"
                strokeDasharray="2 4"
              />

              {/* Natural Earth Country Polygons */}
              <g>
                {countryPaths.map((country) => {
                  const mappedRegion = isoToRegion.get(country.id);
                  const isActive =
                    mappedRegion && mappedRegion.id === activeRegion.id;
                  const isHovered =
                    mappedRegion && mappedRegion.id === hoveredRegionId;

                  let fill = "#121722";
                  let stroke = "#212A3E";
                  let strokeWidth = 0.55;

                  if (mappedRegion) {
                    if (isActive) {
                      fill = `${mappedRegion.accentColor}52`;
                      stroke = mappedRegion.accentColor;
                      strokeWidth = 1.25;
                    } else if (isHovered) {
                      fill = `${mappedRegion.accentColor}38`;
                      stroke = mappedRegion.accentColor;
                      strokeWidth = 1.0;
                    } else {
                      fill = "#261F13";
                      stroke = "rgba(229, 169, 60, 0.42)";
                      strokeWidth = 0.75;
                    }
                  }

                  return (
                    <path
                      key={country.id || country.name}
                      d={country.d}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      onMouseEnter={() => {
                        if (mappedRegion) setHoveredRegionId(mappedRegion.id);
                      }}
                      onMouseLeave={() => {
                        if (mappedRegion) setHoveredRegionId(null);
                      }}
                      onClick={() => {
                        if (mappedRegion) setSelectedRegionId(mappedRegion.id);
                      }}
                      className={
                        mappedRegion
                          ? "cursor-pointer transition-all duration-300"
                          : "pointer-events-none"
                      }
                    />
                  );
                })}
              </g>

              {/* Subtle golden arc lines linking active region to fellow cinema hubs */}
              {(() => {
                const activePin = projectedPins.find(
                  (p) => p.region.id === activeRegion.id
                );
                if (!activePin) return null;
                return projectedPins
                  .filter((p) => p.region.id !== activeRegion.id)
                  .slice(0, 6)
                  .map((other) => {
                    const mx = (activePin.x + other.x) / 2;
                    const my = Math.min(activePin.y, other.y) - 28;
                    return (
                      <path
                        key={`arc-${other.region.id}`}
                        d={`M ${activePin.x.toFixed(1)} ${activePin.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${other.x.toFixed(1)} ${other.y.toFixed(1)}`}
                        fill="none"
                        stroke={activeRegion.accentColor}
                        strokeOpacity="0.14"
                        strokeWidth="0.8"
                        strokeDasharray="3 5"
                        className="pointer-events-none"
                      />
                    );
                  });
              })()}

              {/* Glowing Cinema Beacon Pins */}
              <g>
                {projectedPins.map(({ region, x, y }) => {
                  const isActive = region.id === activeRegion.id;
                  const isHovered = region.id === hoveredRegionId;
                  const [ox, oy] = region.labelOffset ?? [12, 4];
                  const pinRadius = isActive
                    ? 9.5
                    : Math.min(8.5, 5 + region.movies.length * 0.45);

                  return (
                    <g
                      key={region.id}
                      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}
                      onMouseEnter={() => setHoveredRegionId(region.id)}
                      onMouseLeave={() => setHoveredRegionId(null)}
                      onClick={() => setSelectedRegionId(region.id)}
                      className="cursor-pointer"
                    >
                      {/* Outer breathing halo */}
                      <circle
                        r={isActive ? 22 : isHovered ? 16 : 12}
                        fill={region.accentColor}
                        fillOpacity={isActive ? 0.24 : isHovered ? 0.18 : 0.11}
                        className="transition-all duration-300"
                      />
                      {isActive && (
                        <circle
                          r="15"
                          fill="none"
                          stroke={region.accentColor}
                          strokeWidth="1.2"
                          strokeOpacity="0.7"
                        />
                      )}

                      {/* Core beacon dot */}
                      <circle
                        r={pinRadius}
                        fill={isActive ? region.accentColor : "#0C0F17"}
                        stroke={region.accentColor}
                        strokeWidth={isActive ? 2 : 1.6}
                        filter={isActive ? "url(#goldBeaconGlow)" : undefined}
                      />

                      {/* Movie count inside pin */}
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={isActive ? "#08090C" : "#F7F4ED"}
                        fontSize={isActive ? "9.5" : "8.5"}
                        fontFamily="var(--font-mono)"
                        fontWeight="700"
                        className="pointer-events-none"
                      >
                        {region.movies.length}
                      </text>

                      {/* Crisp dark-haloed territory label */}
                      <text
                        x={ox}
                        y={oy}
                        textAnchor={ox < 0 ? "end" : ox === 0 ? "middle" : "start"}
                        dominantBaseline="central"
                        fill={isActive || isHovered ? "#FFFFFF" : "#D6D3CB"}
                        fontSize={isActive ? "12" : "10.5"}
                        fontWeight={isActive || isHovered ? "700" : "500"}
                        stroke="#07090F"
                        strokeWidth="4"
                        paintOrder="stroke"
                        className="pointer-events-none"
                      >
                        {region.name}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </div>

        {/* Selected Region Instant Masterpiece Showcase Drawer */}
        <div
          className="border-t border-white/10 bg-gradient-to-b from-[#0E121D] to-[#0B0E16] p-5 sm:p-7"
          style={{
            boxShadow: `inset 0 1px 0 ${activeRegion.accentColor}40`,
          }}
        >
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-medium"
                  style={{
                    borderColor: `${activeRegion.accentColor}55`,
                    backgroundColor: `${activeRegion.accentColor}1a`,
                    color: activeRegion.accentColor,
                  }}
                >
                  <MapPin className="h-3 w-3" />
                  {activeRegion.cityTag}
                </span>
                <span className="font-mono text-[11px] text-[#8D95A5]">
                  {activeRegion.englishName}
                </span>
              </div>

              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#F7F4ED] sm:text-3xl">
                {activeRegion.name} · 代表作与高分遗珠
              </h3>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                {activeRegion.cinemaSignature}
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-black/30 px-4 py-2.5 text-xs">
              <div>
                <span className="text-[10px] text-[#7E8696]">收录作品</span>
                <div className="font-mono text-base font-bold text-[#F5F2EB]">
                  {activeRegion.movies.length} 部
                </div>
              </div>
              <div className="h-7 w-px bg-white/10" />
              <div>
                <span className="text-[10px] text-[#7E8696]">平均综合</span>
                <div
                  className="font-mono text-base font-bold"
                  style={{ color: activeRegion.accentColor }}
                >
                  {activeRegion.avgConsensus.toFixed(1)}
                </div>
              </div>
              <div className="h-7 w-px bg-white/10" />
              <div>
                <span className="block text-[10px] text-[#7E8696]">最高遗珠</span>
                <div className="inline-flex items-center gap-1 font-mono text-base font-bold text-[#2DD4BF]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeRegion.maxHiddenGem}
                </div>
              </div>
            </div>
          </div>

          {/* Instant Masterpiece Poster Cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {activeRegion.movies.map((movie) => (
              <div key={movie.id} className="flex flex-col gap-2">
                <MovieCard
                  movie={movie}
                  watchlistEntry={watchlistEntries[movie.id]}
                  onSelect={(m) => onSelectMovie(m, false)}
                  onToggleWatchlist={onToggleWatchlist}
                />
                {movie.trailer && (
                  <button
                    type="button"
                    onClick={() => onSelectMovie(movie, true)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-[#CBD5E1] transition-colors hover:border-[#E5A93C]/45 hover:bg-[#E5A93C]/12 hover:text-[#F5D082]"
                  >
                    <Play className="h-3 w-3 fill-current text-[#E5A93C]" />
                    <span>观看官方预告</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
