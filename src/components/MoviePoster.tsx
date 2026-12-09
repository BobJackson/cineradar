"use client";

import React, { useState } from "react";
import { PosterMotif, PosterPalette } from "@/types/movie";

interface MoviePosterProps {
  title: string;
  originalTitle: string;
  director: string;
  year: number;
  region: string;
  runtime?: number;
  posterUrl?: string | null;
  palette: PosterPalette;
  motif: PosterMotif;
  awardsCount?: number;
  variant?: "card" | "hero" | "compact";
  showTopMeta?: boolean;
  reserveBottomRight?: boolean;
  className?: string;
}

function MotifArtwork({
  motif,
  palette,
}: {
  motif: PosterMotif;
  palette: PosterPalette;
}) {
  const { accent, secondary, surface } = palette;

  switch (motif) {
    case "flame":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="fg1" cx="50%" cy="62%" r="55%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.85" />
              <stop offset="48%" stopColor={secondary} stopOpacity="0.32" />
              <stop offset="100%" stopColor={surface} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="320" fill="url(#fg1)" />
          <path
            d="M120 74 C145 128 174 160 164 214 C157 248 136 266 120 266 C104 266 83 248 76 214 C66 160 95 128 120 74 Z"
            fill={accent}
            fillOpacity="0.22"
            stroke={accent}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M120 124 C135 156 149 178 143 212 C139 232 128 244 120 244 C112 244 101 232 97 212 C91 178 105 156 120 124 Z"
            fill={secondary}
            fillOpacity="0.34"
          />
          <line x1="28" y1="224" x2="212" y2="224" stroke={accent} strokeOpacity="0.3" strokeWidth="0.8" />
          <circle cx="120" cy="64" r="3" fill={accent} fillOpacity="0.9" />
        </svg>
      );

    case "waves":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="wg1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={secondary} stopOpacity="0.35" />
              <stop offset="55%" stopColor={accent} stopOpacity="0.25" />
              <stop offset="100%" stopColor={surface} stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <rect width="240" height="320" fill="url(#wg1)" />
          <circle cx="120" cy="112" r="42" fill={secondary} fillOpacity="0.32" />
          <circle cx="120" cy="112" r="24" fill={secondary} fillOpacity="0.65" />
          {[168, 184, 200, 218, 238, 258].map((y, idx) => (
            <path
              key={y}
              d={`M -10 ${y} Q 55 ${y - 12 - idx}, 120 ${y} T 250 ${y}`}
              fill="none"
              stroke={accent}
              strokeOpacity={0.62 - idx * 0.08}
              strokeWidth={1.4 - idx * 0.12}
            />
          ))}
        </svg>
      );

    case "window":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="win1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor={secondary} stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <rect x="44" y="54" width="152" height="176" rx="2" fill="url(#win1)" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="120" y1="54" x2="120" y2="230" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="44" y1="142" x2="196" y2="142" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" />
          <polygon points="44,230 196,230 226,310 14,310" fill={accent} fillOpacity="0.09" />
          <circle cx="156" cy="96" r="18" fill={secondary} fillOpacity="0.28" />
        </svg>
      );

    case "stairs":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="st1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
              <stop offset="100%" stopColor={secondary} stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="240" height="320" fill="url(#st1)" fillOpacity="0.4" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              x={22 + i * 24}
              y={88 + i * 22}
              width={218 - i * 24}
              height={18}
              fill={i % 2 === 0 ? accent : secondary}
              fillOpacity={0.14 + i * 0.04}
              stroke={accent}
              strokeOpacity="0.3"
              strokeWidth="0.7"
            />
          ))}
          <circle cx="64" cy="78" r="18" fill={secondary} fillOpacity="0.5" />
        </svg>
      );

    case "eclipse":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="ec1" cx="50%" cy="42%" r="48%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.78" />
              <stop offset="55%" stopColor={secondary} stopOpacity="0.22" />
              <stop offset="100%" stopColor={surface} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="320" fill="url(#ec1)" />
          <circle cx="120" cy="134" r="56" fill="none" stroke={accent} strokeOpacity="0.65" strokeWidth="1.4" />
          <circle cx="120" cy="134" r="76" fill="none" stroke={accent} strokeOpacity="0.2" strokeWidth="0.8" strokeDasharray="3 5" />
          <circle cx="126" cy="132" r="49" fill={palette.bg} fillOpacity="0.92" />
        </svg>
      );

    case "neon-rain":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="nr1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
              <stop offset="100%" stopColor={secondary} stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <rect width="240" height="320" fill="url(#nr1)" />
          {[32, 62, 88, 118, 148, 178, 206].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1={28 + (idx % 3) * 20}
              x2={x - 16}
              y2={240 + (idx % 2) * 30}
              stroke={idx % 2 === 0 ? accent : secondary}
              strokeOpacity={0.35 + (idx % 3) * 0.14}
              strokeWidth={idx % 3 === 0 ? 1.8 : 0.9}
            />
          ))}
          <rect x="48" y="96" width="144" height="58" rx="4" fill="none" stroke={accent} strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx="154" cy="125" r="14" fill={secondary} fillOpacity="0.45" />
        </svg>
      );

    case "curtain":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={i * 30}
              y="0"
              width="30"
              height="320"
              fill={i % 2 === 0 ? accent : secondary}
              fillOpacity={0.07 + (i % 3) * 0.05}
            />
          ))}
          <ellipse cx="120" cy="138" rx="52" ry="72" fill={palette.bg} fillOpacity="0.72" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="120" cy="126" r="22" fill={accent} fillOpacity="0.34" />
        </svg>
      );

    case "prism":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <polygon points="120,60 194,202 46,202" fill={accent} fillOpacity="0.14" stroke={accent} strokeOpacity="0.65" strokeWidth="1.4" />
          <polygon points="120,92 172,190 68,190" fill={secondary} fillOpacity="0.16" stroke={secondary} strokeOpacity="0.5" strokeWidth="1" />
          <line x1="12" y1="146" x2="102" y2="146" stroke="#F5F2EB" strokeOpacity="0.6" strokeWidth="1.4" />
          <line x1="146" y1="138" x2="232" y2="112" stroke={accent} strokeOpacity="0.7" strokeWidth="1.4" />
          <line x1="150" y1="148" x2="232" y2="148" stroke="#F5F2EB" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="146" y1="158" x2="232" y2="186" stroke={secondary} strokeOpacity="0.7" strokeWidth="1.4" />
        </svg>
      );

    case "spiral":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          {[22, 40, 60, 82, 106].map((r, idx) => (
            <circle
              key={r}
              cx={120 + (idx % 2 === 0 ? -4 : 4)}
              cy={138}
              r={r}
              fill="none"
              stroke={idx % 2 === 0 ? accent : secondary}
              strokeOpacity={0.58 - idx * 0.09}
              strokeWidth={1.4 - idx * 0.14}
              strokeDasharray={idx === 2 ? "6 4" : undefined}
            />
          ))}
          <circle cx="120" cy="138" r="10" fill={accent} fillOpacity="0.75" />
        </svg>
      );

    case "vinyl":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="120" cy="136" r="80" fill={surface} stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" />
          {[68, 56, 44].map((r) => (
            <circle key={r} cx="120" cy="136" r={r} fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="0.8" />
          ))}
          <circle cx="120" cy="136" r="24" fill={accent} fillOpacity="0.72" />
          <circle cx="120" cy="136" r="5" fill={palette.bg} />
          <line x1="186" y1="74" x2="144" y2="152" stroke={secondary} strokeOpacity="0.75" strokeWidth="2" />
        </svg>
      );

    case "bridge":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <line x1="0" y1="176" x2="240" y2="176" stroke={accent} strokeOpacity="0.65" strokeWidth="1.6" />
          <path d="M 0 176 Q 60 88, 120 176 T 240 176" fill="none" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
          <path d="M 0 176 Q 60 250, 120 176 T 240 176" fill="none" stroke={secondary} strokeOpacity="0.25" strokeWidth="1" />
          <circle cx="176" cy="96" r="20" fill={secondary} fillOpacity="0.42" />
        </svg>
      );

    case "monolith":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="mo1" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
              <stop offset="100%" stopColor={surface} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="320" fill="url(#mo1)" />
          <rect x="82" y="54" width="76" height="174" fill={palette.bg} stroke={accent} strokeOpacity="0.62" strokeWidth="1.4" />
          <line x1="120" y1="54" x2="120" y2="228" stroke={secondary} strokeOpacity="0.45" strokeWidth="0.9" />
          <circle cx="120" cy="40" r="4" fill={secondary} fillOpacity="0.85" />
        </svg>
      );

    case "forest":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="fo1" cx="52%" cy="30%" r="55%">
              <stop offset="0%" stopColor={secondary} stopOpacity="0.45" />
              <stop offset="60%" stopColor={accent} stopOpacity="0.18" />
              <stop offset="100%" stopColor={surface} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="320" fill="url(#fo1)" />
          {[32, 68, 108, 152, 192].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="0"
              width={8 + (i % 3) * 4}
              height="320"
              fill={palette.bg}
              fillOpacity={0.55 + (i % 2) * 0.2}
            />
          ))}
          <circle cx="124" cy="96" r="28" fill={secondary} fillOpacity="0.38" />
        </svg>
      );

    case "fog-coast":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect x="0" y="96" width="240" height="34" fill={accent} fillOpacity="0.14" />
          <rect x="0" y="144" width="240" height="24" fill={secondary} fillOpacity="0.12" />
          <rect x="0" y="182" width="240" height="44" fill={accent} fillOpacity="0.09" />
          <path d="M 0 202 L 72 152 L 138 186 L 200 144 L 240 172 L 240 320 L 0 320 Z" fill={palette.bg} fillOpacity="0.72" />
          <circle cx="64" cy="86" r="20" fill={accent} fillOpacity="0.38" />
        </svg>
      );

    case "horizon":
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="hz1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
              <stop offset="52%" stopColor={secondary} stopOpacity="0.22" />
              <stop offset="53%" stopColor={palette.bg} stopOpacity="0.92" />
              <stop offset="100%" stopColor={surface} stopOpacity="0.98" />
            </linearGradient>
          </defs>
          <rect width="240" height="320" fill="url(#hz1)" />
          <circle cx="120" cy="166" r="34" fill={accent} fillOpacity="0.52" />
          <line x1="0" y1="166" x2="240" y2="166" stroke={accent} strokeOpacity="0.75" strokeWidth="1.3" />
        </svg>
      );

    case "moonlight":
    default:
      return (
        <svg viewBox="0 0 240 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="ml1" cx="50%" cy="34%" r="54%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.52" />
              <stop offset="55%" stopColor={secondary} stopOpacity="0.16" />
              <stop offset="100%" stopColor={surface} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="320" fill="url(#ml1)" />
          <circle cx="120" cy="114" r="44" fill={accent} fillOpacity="0.28" />
          <circle cx="120" cy="114" r="28" fill={accent} fillOpacity="0.65" />
          <line x1="56" y1="214" x2="184" y2="214" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />
          <line x1="84" y1="226" x2="156" y2="226" stroke={accent} strokeOpacity="0.28" strokeWidth="0.9" />
        </svg>
      );
  }
}

export function MoviePoster({
  title,
  originalTitle,
  director,
  year,
  region,
  runtime,
  posterUrl,
  palette,
  motif,
  awardsCount = 0,
  variant = "card",
  showTopMeta = true,
  reserveBottomRight = false,
  className = "",
}: MoviePosterProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const showRealPoster = Boolean(posterUrl && failedUrl !== posterUrl);

  if (showRealPoster && posterUrl) {
    return (
      <div
        className={`relative overflow-hidden bg-[#10131C] ${className}`}
        style={{ backgroundColor: palette.bg }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={posterUrl}
          alt={`${title} (${year}) 电影海报`}
          loading={variant === "hero" ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(posterUrl)}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {/* Subtle edge-only cinema vignette so badges stay legible without muting poster colors */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 via-black/15 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        {/* Delicate inner glossy poster rim */}
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-[#E5A93C]/40" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(160deg, ${palette.surface} 0%, ${palette.bg} 78%)`,
      }}
    >
      {/* Bespoke geometric art-house background */}
      <div className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
        <MotifArtwork motif={motif} palette={palette} />
      </div>

      {/* Subtle cinema frame border */}
      <div
        className="pointer-events-none absolute inset-2.5 border"
        style={{ borderColor: `${palette.accent}28` }}
      />

      {/* Vignette for guaranteed text contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/65" />

      {/* Top credit bar */}
      {variant !== "compact" && showTopMeta ? (
        <div className="relative z-10 flex items-center justify-between px-4 pt-4 text-[9px] tracking-[0.2em] text-white/65 uppercase">
          <span className="truncate max-w-[70%] font-mono">
            {director.split("/")[0].trim()}
          </span>
          {awardsCount > 0 && (
            <span
              className="rounded-full border px-1.5 py-0.5 text-[8px] font-medium tracking-wider"
              style={{
                borderColor: `${palette.accent}66`,
                color: palette.accent,
                backgroundColor: `${palette.bg}aa`,
              }}
            >
              ★ 获奖
            </span>
          )}
        </div>
      ) : (
        <div className="h-2" />
      )}

      {/* Bottom typography block */}
      <div
        className={`relative z-10 ${
          variant === "compact"
            ? "px-2.5 pb-2.5"
            : variant === "hero"
              ? "px-5 pb-5"
              : reserveBottomRight
                ? "pl-4 pr-16 pb-3.5"
                : "px-4 pb-4"
        }`}
      >
        {variant !== "compact" && (
          <p
            className="mb-1 truncate font-mono text-[9px] tracking-[0.16em] uppercase"
            style={{ color: `${palette.accent}dd` }}
          >
            {year} · {region}
            {runtime ? ` · ${runtime}M` : ""}
          </p>
        )}
        <h3
          className={`font-editorial font-semibold leading-tight text-[#F7F4ED] drop-shadow-sm ${
            variant === "hero"
              ? "text-2xl sm:text-3xl"
              : variant === "compact"
                ? "text-xs line-clamp-2"
                : "text-lg sm:text-xl line-clamp-2"
          }`}
        >
          {title}
        </h3>
        {variant !== "compact" && (
          <p className="mt-1 truncate font-editorial text-[11px] italic text-white/60">
            {originalTitle}
          </p>
        )}
      </div>
    </div>
  );
}
