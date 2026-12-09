"use client";

import React from "react";

interface FestivalLaurelProps {
  title: string;
  subtitle?: string;
  year?: number | string;
  accentColor?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function FestivalLaurel({
  title,
  subtitle,
  year,
  accentColor = "#E5A93C",
  size = "md",
  className = "",
}: FestivalLaurelProps) {
  const dims =
    size === "lg"
      ? { w: 176, h: 116, titleCls: "text-sm", subCls: "text-[10px]", px: "px-8" }
      : size === "sm"
        ? { w: 132, h: 86, titleCls: "text-[11px]", subCls: "text-[8.5px]", px: "px-7" }
        : { w: 146, h: 98, titleCls: "text-xs", subCls: "text-[9px]", px: "px-7" };

  // Stylized symmetric laurel leaf cluster on left & right arcs
  const leftLeaves = [
    { cx: 29, cy: 74, r: -48 },
    { cx: 21, cy: 64, r: -34 },
    { cx: 16, cy: 52, r: -18 },
    { cx: 15, cy: 39, r: -2 },
    { cx: 18, cy: 26, r: 16 },
    { cx: 26, cy: 15, r: 34 },
    { cx: 38, cy: 9, r: 52 },
  ];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: dims.w, height: dims.h }}
    >
      <svg
        viewBox="0 0 140 94"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Left & Right curved stems */}
        <path
          d="M 48 84 C 22 76, 12 48, 22 22 C 26 14, 34 9, 44 7"
          fill="none"
          stroke={accentColor}
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 92 84 C 118 76, 128 48, 118 22 C 114 14, 106 9, 96 7"
          fill="none"
          stroke={accentColor}
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Left wreath leaves */}
        {leftLeaves.map((leaf, i) => (
          <g
            key={`l-${i}`}
            transform={`translate(${leaf.cx} ${leaf.cy}) rotate(${leaf.r})`}
          >
            <ellipse
              cx="-4"
              cy="0"
              rx="5.5"
              ry="2.2"
              fill={accentColor}
              fillOpacity={0.85 - i * 0.04}
            />
            <ellipse
              cx="4.5"
              cy="-1.5"
              rx="4.8"
              ry="1.9"
              fill={accentColor}
              fillOpacity={0.62 - i * 0.03}
            />
          </g>
        ))}

        {/* Mirrored Right wreath leaves */}
        {leftLeaves.map((leaf, i) => (
          <g
            key={`r-${i}`}
            transform={`translate(${140 - leaf.cx} ${leaf.cy}) rotate(${-leaf.r})`}
          >
            <ellipse
              cx="4"
              cy="0"
              rx="5.5"
              ry="2.2"
              fill={accentColor}
              fillOpacity={0.85 - i * 0.04}
            />
            <ellipse
              cx="-4.5"
              cy="-1.5"
              rx="4.8"
              ry="1.9"
              fill={accentColor}
              fillOpacity={0.62 - i * 0.03}
            />
          </g>
        ))}

        {/* Bottom crossed stem tie */}
        <circle cx="70" cy="85" r="2" fill={accentColor} fillOpacity="0.75" />
      </svg>

      {/* Center typographic label */}
      <div
        className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-1.5 text-center ${dims.px}`}
      >
        {year && (
          <span
            className="font-mono text-[8px] tracking-[0.2em] uppercase opacity-75"
            style={{ color: accentColor }}
          >
            EST. {year}
          </span>
        )}
        <span
          className={`font-editorial font-semibold leading-tight text-[#F7F4ED] ${dims.titleCls}`}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className={`mt-0.5 line-clamp-1 font-mono tracking-wider uppercase opacity-80 ${dims.subCls}`}
            style={{ color: accentColor }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
