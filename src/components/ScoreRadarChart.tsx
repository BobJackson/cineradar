"use client";

import React, { useState } from "react";
import {
  formatPlatformScore,
  PLATFORM_META,
  PLATFORM_ORDER,
} from "@/lib/scoring";
import { MultiPlatformRatings, PlatformKey } from "@/types/movie";

interface ScoreRadarChartProps {
  ratings: MultiPlatformRatings;
  normalizedRatings: Record<PlatformKey, number | null>;
  size?: number;
  compact?: boolean;
  accentColor?: string;
}

export function ScoreRadarChart({
  ratings,
  normalizedRatings,
  size = 240,
  compact = false,
  accentColor = "#E5A93C",
}: ScoreRadarChartProps) {
  const [hoveredKey, setHoveredKey] = useState<PlatformKey | null>(null);

  const cx = size / 2;
  const cy = size / 2;
  const radius = compact ? size * 0.31 : size * 0.33;
  const rings = [40, 60, 80, 100];

  const getPoint = (index: number, pct: number) => {
    const angle = (Math.PI * 2 * index) / PLATFORM_ORDER.length - Math.PI / 2;
    const r = (Math.max(12, pct) / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const getLabelPoint = (index: number) => {
    const angle = (Math.PI * 2 * index) / PLATFORM_ORDER.length - Math.PI / 2;
    const r = radius + (compact ? 22 : 31);
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const polygonPoints = PLATFORM_ORDER.map((key, idx) => {
    const val = normalizedRatings[key] ?? 22;
    const pt = getPoint(idx, val);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(" ");

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible select-none"
        role="img"
        aria-label="五平台评分雷达图"
      >
        <defs>
          <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.45" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.08" />
          </radialGradient>
        </defs>

        {/* Concentric pentagon grid rings */}
        {rings.map((ring) => {
          const pts = PLATFORM_ORDER.map((_, idx) => {
            const p = getPoint(idx, ring);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(" ");
          return (
            <polygon
              key={ring}
              points={pts}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeDasharray={ring === 100 ? undefined : "2 3"}
              strokeWidth={ring === 100 ? 1 : 0.8}
            />
          );
        })}

        {/* Spokes */}
        {PLATFORM_ORDER.map((key, idx) => {
          const outer = getPoint(idx, 100);
          return (
            <line
              key={key}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="0.8"
            />
          );
        })}

        {/* Data polygon */}
        <polygon
          points={polygonPoints}
          fill="url(#radarGlow)"
          stroke={accentColor}
          strokeWidth={compact ? 1.8 : 2.2}
          strokeLinejoin="round"
        />

        {/* Vertex markers & interactive labels */}
        {PLATFORM_ORDER.map((key, idx) => {
          const norm = normalizedRatings[key];
          const pt = getPoint(idx, norm ?? 22);
          const lbl = getLabelPoint(idx);
          const meta = PLATFORM_META[key];
          const isHovered = hoveredKey === key;
          const nativeDisplay = formatPlatformScore(key, ratings[key].value);

          return (
            <g
              key={key}
              onMouseEnter={() => setHoveredKey(key)}
              onMouseLeave={() => setHoveredKey(null)}
              className="cursor-pointer"
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : compact ? 3.2 : 4.2}
                fill={norm !== null ? meta.color : "#475569"}
                stroke="#08090C"
                strokeWidth="1.5"
                className="transition-all duration-150"
              />
              <text
                x={lbl.x}
                y={lbl.y - (compact ? 2 : 5)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isHovered ? "#FFFFFF" : "#A1A7B5"}
                fontSize={compact ? 10 : 11}
                fontWeight={isHovered ? 600 : 500}
              >
                {meta.shortLabel}
              </text>
              <text
                x={lbl.x}
                y={lbl.y + (compact ? 10 : 10)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={norm !== null ? meta.color : "#64748B"}
                fontSize={compact ? 10 : 11.5}
                fontFamily="var(--font-mono)"
                fontWeight={600}
              >
                {nativeDisplay}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
