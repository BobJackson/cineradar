"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { EnrichedMovie } from "@/types/movie";

interface GemScatterRadarProps {
  movies: EnrichedMovie[];
  onSelectMovie: (movie: EnrichedMovie) => void;
}

export function GemScatterRadar({
  movies,
  onSelectMovie,
}: GemScatterRadarProps) {
  const [hovered, setHovered] = useState<EnrichedMovie | null>(null);

  const width = 760;
  const height = 310;
  const pad = { top: 28, right: 32, bottom: 44, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  // X: exposureIndex 10..100 (left = rare / underseen, right = mainstream blockbuster)
  // Y: consensusScore 6.6..9.6 (top = masterpiece)
  const mapX = (exposure: number) => {
    const clamped = Math.max(10, Math.min(100, exposure));
    return pad.left + ((clamped - 10) / 90) * plotW;
  };
  const mapY = (score: number) => {
    const clamped = Math.max(6.6, Math.min(9.6, score));
    return pad.top + plotH - ((clamped - 6.6) / 3.0) * plotH;
  };

  // Golden Hidden Gem Zone: exposure <= 55, score >= 7.8
  const gemZoneX = pad.left;
  const gemZoneW = mapX(55) - pad.left;
  const gemZoneY = pad.top;
  const gemZoneH = mapY(7.8) - pad.top;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E1118]/90 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#2DD4BF] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>冷门遗珠象限雷达 · Exposure vs Consensus</span>
          </div>
          <p className="mt-1 text-sm text-[#A1A7B5]">
            越靠左上角代表<span className="text-[#F5F2EB]">「越少被主流看见，但全网口碑越硬」</span>。点击任意光点即可查看评分雷达。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#A1A7B5]">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2DD4BF]" />
            冷门遗珠
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C084FC]" />
            口碑分歧
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5A93C]" />
            全网共识
          </span>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="min-w-[600px] w-full h-auto select-none"
          role="img"
          aria-label="冷门遗珠象限散点图"
        >
          <defs>
            <linearGradient id="gemZoneGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#E5A93C" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {/* Golden Hidden Gem Quadrant */}
          <rect
            x={gemZoneX}
            y={gemZoneY}
            width={gemZoneW}
            height={gemZoneH}
            rx="8"
            fill="url(#gemZoneGrad)"
            stroke="rgba(45, 212, 191, 0.25)"
            strokeDasharray="4 4"
          />
          <text
            x={gemZoneX + 12}
            y={gemZoneY + 20}
            fill="#2DD4BF"
            fontSize="11"
            fontWeight="600"
          >
            ✦ 黄金遗珠区（高口碑 · 低曝光）
          </text>

          {/* Horizontal score grid lines */}
          {[7.0, 7.5, 8.0, 8.5, 9.0, 9.5].map((score) => {
            const y = mapY(score);
            return (
              <g key={score}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={width - pad.right}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                />
                <text
                  x={pad.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#697082"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {score.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Vertical exposure guides */}
          {[
            { val: 20, label: "极度冷门" },
            { val: 45, label: "影迷圈层" },
            { val: 70, label: "破圈佳作" },
            { val: 92, label: "全民热片" },
          ].map((tick) => {
            const x = mapX(tick.val);
            return (
              <g key={tick.val}>
                <line
                  x1={x}
                  y1={pad.top}
                  x2={x}
                  y2={height - pad.bottom}
                  stroke="rgba(255,255,255,0.05)"
                />
                <text
                  x={x}
                  y={height - pad.bottom + 20}
                  textAnchor="middle"
                  fill="#697082"
                  fontSize="10.5"
                >
                  {tick.label}
                </text>
              </g>
            );
          })}

          {/* Axis labels */}
          <text
            x={pad.left - 34}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            fill="#8D95A5"
            fontSize="10.5"
            transform={`rotate(-90 ${pad.left - 34} ${pad.top + plotH / 2})`}
          >
            全网综合分
          </text>
          <text
            x={pad.left + plotW / 2}
            y={height - 6}
            textAnchor="middle"
            fill="#8D95A5"
            fontSize="10.5"
          >
            主流曝光度（越靠左越冷门）→
          </text>

          {/* Movie dots */}
          {movies.map((movie) => {
            const x = mapX(movie.exposureIndex);
            const y = mapY(movie.metrics.consensusScore);
            const isHovered = hovered?.id === movie.id;
            const fill =
              movie.metrics.primaryBadge === "hidden-gem"
                ? "#2DD4BF"
                : movie.metrics.primaryBadge === "polarizing"
                  ? "#C084FC"
                  : "#E5A93C";

            return (
              <g
                key={movie.id}
                onMouseEnter={() => setHovered(movie)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelectMovie(movie)}
                className="cursor-pointer"
              >
                {isHovered && (
                  <circle
                    cx={x}
                    cy={y}
                    r="15"
                    fill={fill}
                    fillOpacity="0.2"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 7.5 : 5.2}
                  fill={fill}
                  fillOpacity={isHovered ? 1 : 0.85}
                  stroke="#08090C"
                  strokeWidth="1.5"
                  className="transition-all duration-150"
                />
              </g>
            );
          })}

          {/* Crisp foreground labels rendered after all dots so text never sits beneath dots */}
          {movies
            .filter(
              (m) =>
                hovered?.id === m.id ||
                (!hovered && m.metrics.hiddenGemScore >= 89)
            )
            .map((movie) => {
              const x = mapX(movie.exposureIndex);
              const y = mapY(movie.metrics.consensusScore);
              const isHovered = hovered?.id === movie.id;
              const flipLeft = x > width - 170;

              return (
                <text
                  key={`label-${movie.id}`}
                  x={flipLeft ? x - 11 : x + 11}
                  y={y - 6}
                  textAnchor={flipLeft ? "end" : "start"}
                  fill={isHovered ? "#FFFFFF" : "#D6E4E1"}
                  fontSize={isHovered ? "11.5" : "10"}
                  fontWeight={isHovered ? "600" : "500"}
                  stroke="#0E1118"
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  className="pointer-events-none"
                >
                  {movie.title}
                </text>
              );
            })}
        </svg>

        {/* Live hover preview strip */}
        <div className="mt-3 flex min-h-[42px] items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-4 py-2 text-xs">
          {hovered ? (
            <>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-semibold text-[#F5F2EB]">
                  {hovered.title} ({hovered.year})
                </span>
                <span className="text-[#A1A7B5]">导演：{hovered.director}</span>
                <span className="rounded-md bg-[#2DD4BF]/15 px-2 py-0.5 font-mono text-[#2DD4BF]">
                  遗珠指数 {hovered.metrics.hiddenGemScore}
                </span>
                <span className="rounded-md bg-[#E5A93C]/15 px-2 py-0.5 font-mono text-[#E5A93C]">
                  综合 {hovered.metrics.consensusScore.toFixed(1)}
                </span>
              </div>
              <span className="hidden text-[#A1A7B5] sm:inline">
                点击圆点展开详情 →
              </span>
            </>
          ) : (
            <span className="text-[#697082]">
              将鼠标悬停在散点图光点上，查看各影片曝光度、遗珠指数与跨平台口碑定位
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
