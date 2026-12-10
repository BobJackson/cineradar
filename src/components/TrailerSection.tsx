"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Film,
  Play,
  Search,
  Square,
} from "lucide-react";
import { buildTrailerEmbedUrl } from "@/lib/trailer";
import { EnrichedMovie } from "@/types/movie";

interface TrailerSectionProps {
  movie: EnrichedMovie;
  /** When true, immediately start playing the embedded trailer */
  initialAutoPlay?: boolean;
}

export function TrailerSection({
  movie,
  initialAutoPlay = false,
}: TrailerSectionProps) {
  const trailer = movie.trailer;
  const videoKey = trailer ? `${movie.id}:${trailer.videoId}` : null;

  const [playingKey, setPlayingKey] = useState<string | null>(() =>
    initialAutoPlay && videoKey ? videoKey : null
  );

  const biliSearchUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent(
    `${movie.title} ${movie.year} 预告片`
  )}`;
  const ytQueryTitle = movie.originalTitle.split("/")[0].trim() || movie.title;
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${ytQueryTitle} ${movie.year} official trailer`
  )}`;
  const imdbVideoUrl = movie.imdbId
    ? `https://www.imdb.com/title/${movie.imdbId}/videogallery/`
    : null;

  // Graceful multi-platform trailer discovery bar when a rare film has no verified embeddable trailer yet
  if (!trailer || !videoKey) {
    return (
      <section
        id="movie-trailer-section"
        className="overflow-hidden rounded-2xl border border-white/10 bg-[#0E121B]/90 p-4 sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#F5F2EB] uppercase">
              <Film className="h-4 w-4 text-[#E5A93C]" />
              预告片跨平台直达 · Multi-Source Trailer
            </div>
            <p className="text-xs text-[#94A3B8]">
              该片暂未收录可直连内嵌的官方预告片，可一键前往 B站、YouTube 或 IMDb 检索观看官方原版预告。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={biliSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#22B8CF]/35 bg-[#22B8CF]/12 px-3 py-1.5 text-xs font-medium text-[#67E8F9] transition-colors hover:bg-[#22B8CF]/22"
            >
              <Search className="h-3.5 w-3.5" />
              B站搜预告
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
            <a
              href={youtubeSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FB7185]/35 bg-[#FB7185]/12 px-3 py-1.5 text-xs font-medium text-[#FDA4AF] transition-colors hover:bg-[#FB7185]/22"
            >
              <Play className="h-3.5 w-3.5" />
              YouTube 预告
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
            {imdbVideoUrl && (
              <a
                href={imdbVideoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5A93C]/35 bg-[#E5A93C]/12 px-3 py-1.5 text-xs font-medium text-[#F5D082] transition-colors hover:bg-[#E5A93C]/22"
              >
                IMDb 官方视频
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            )}
          </div>
        </div>
      </section>
    );
  }

  const isPlaying = playingKey === videoKey;
  const embedSrc = buildTrailerEmbedUrl(
    trailer.provider,
    trailer.videoId,
    trailer.cid,
    true
  );
  const backdropSrc = movie.backdropUrl || movie.posterUrl;

  const providerMeta =
    trailer.provider === "bilibili"
      ? {
          label: "Bilibili · 高清无弹幕",
          pillCls: "border-[#22B8CF]/35 bg-[#22B8CF]/12 text-[#67E8F9]",
          openLabel: "去 B站观看",
        }
      : trailer.provider === "vimeo"
        ? {
            label: "Vimeo Official",
            pillCls: "border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#7DD3FC]",
            openLabel: "去 Vimeo 观看",
          }
        : {
            label: "YouTube Official",
            pillCls: "border-[#FB7185]/35 bg-[#FB7185]/12 text-[#FDA4AF]",
            openLabel: "去 YouTube 观看",
          };

  return (
    <section
      id="movie-trailer-section"
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#0E121B]/95 p-4 sm:p-5"
    >
      {/* Header */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#F5F2EB] uppercase">
            <Film className="h-4 w-4 text-[#E5A93C]" />
            官方预告片 · Trailer
          </span>
          <span className="rounded-full border border-[#E5A93C]/35 bg-[#E5A93C]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#F5D082]">
            {trailer.label}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${providerMeta.pillCls}`}
          >
            {providerMeta.label}
          </span>
          {trailer.duration && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[#A1A7B5]">
              <Clock className="h-3 w-3" />
              {trailer.duration}
            </span>
          )}
          {trailer.dedupedFromCount > 1 && (
            <span
              title={`已自动过滤去重，从 ${trailer.dedupedFromCount} 支候选预告片中仅保留 1 支最优主预告`}
              className="inline-flex items-center gap-1 rounded-full border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 px-2.5 py-0.5 text-[10px] text-[#5EEAD4]"
            >
              <CheckCircle2 className="h-3 w-3" />
              已从 {trailer.dedupedFromCount} 支预告优选 1 支
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isPlaying && (
            <button
              type="button"
              onClick={() => setPlayingKey(null)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
            >
              <Square className="h-3 w-3" />
              收起播放器
            </button>
          )}
          <a
            href={trailer.watchUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#CBD5E1] transition-colors hover:border-white/25 hover:text-white"
          >
            {providerMeta.openLabel}
            <ExternalLink className="h-3 w-3 opacity-65" />
          </a>
          {trailer.provider === "bilibili" ? (
            <a
              href={youtubeSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[#FB7185]/30 bg-[#FB7185]/10 px-2.5 py-1 text-[11px] text-[#FDA4AF] transition-colors hover:bg-[#FB7185]/20"
            >
              YouTube 原版
              <ExternalLink className="h-3 w-3 opacity-75" />
            </a>
          ) : (
            <a
              href={biliSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[#22B8CF]/30 bg-[#22B8CF]/10 px-2.5 py-1 text-[11px] text-[#67E8F9] transition-colors hover:bg-[#22B8CF]/20"
            >
              B站搜中字预告
              <ExternalLink className="h-3 w-3 opacity-75" />
            </a>
          )}
        </div>
      </div>

      {/* 16:9 Cinema Screening Stage */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#050609] shadow-inner">
        {isPlaying ? (
          <iframe
            key={embedSrc}
            src={embedSrc}
            title={`${movie.title} — ${trailer.title}`}
            className="h-full w-full border-0"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="no-referrer"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlayingKey(videoKey)}
            className="group relative flex h-full w-full flex-col items-center justify-center overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-[#E5A93C]/60"
            aria-label={`播放《${movie.title}》官方预告片`}
          >
            {/* Atmospheric background image */}
            {backdropSrc && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={backdropSrc}
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                  movie.backdropUrl
                    ? "opacity-55"
                    : "scale-125 opacity-45 blur-md saturate-125"
                }`}
              />
            )}

            {/* Cinematic letterbox vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/60" />
            <div
              className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-80"
              style={{
                background: `radial-gradient(circle at 50% 48%, ${movie.palette.glow} 0%, transparent 62%)`,
              }}
            />

            {/* Center glowing cinema play button */}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E5A93C]/70 bg-[#E5A93C]/92 text-[#090A0D] shadow-[0_0_40px_rgba(229,169,60,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F5C65D]">
                <Play className="ml-1 h-7 w-7 fill-current" />
              </div>
              <span className="rounded-full border border-white/15 bg-black/55 px-3.5 py-1 text-xs font-medium tracking-wide text-[#F7F4ED] backdrop-blur-md">
                {trailer.provider === "youtube"
                  ? "点击放映 YouTube 官方预告"
                  : "点击放映官方预告片"}
              </span>
            </div>

            {/* Bottom trailer metadata strip */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 px-4 pb-3.5 pt-8">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#F5F2EB] sm:text-sm">
                  {trailer.title}
                </p>
                <p className="mt-0.5 text-[11px] text-[#A1A7B5]">
                  {movie.title} ({movie.year}) · {providerMeta.label}
                </p>
              </div>
              {trailer.duration && (
                <span className="shrink-0 rounded-md border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-xs text-[#F5F2EB]">
                  {trailer.duration}
                </span>
              )}
            </div>
          </button>
        )}
      </div>
    </section>
  );
}
