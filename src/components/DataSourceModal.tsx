"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  CloudDownload,
  Database,
  HardDrive,
  History,
  KeyRound,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import { IS_STATIC_EXPORT } from "@/lib/assets";
import { ApiStatusResponse, DbStatusSummary } from "@/types/movie";

interface DataSourceModalProps {
  open: boolean;
  onClose: () => void;
  tmdbToken: string;
  omdbKey: string;
  status: ApiStatusResponse | null;
  onSaveKeys: (tmdbToken: string, omdbKey: string) => Promise<void>;
  onSyncComplete?: () => Promise<void>;
}

export function DataSourceModal({
  open,
  onClose,
  tmdbToken,
  omdbKey,
  status,
  onSaveKeys,
  onSyncComplete,
}: DataSourceModalProps) {
  const [tokenInput, setTokenInput] = useState(tmdbToken);
  const [omdbInput, setOmdbInput] = useState(omdbKey);
  const [testing, setTesting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [liveDb, setLiveDb] = useState<DbStatusSummary | undefined>(status?.db);
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  if (!open) return null;

  const dbInfo = liveDb ?? status?.db;

  const handleSaveAndTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (IS_STATIC_EXPORT) {
      setTestResult({
        ok: true,
        message:
          "当前为 GitHub Pages 纯静态展馆模式（内置 230 部影片）。如需 SQLite 落库与 TMDB 实时同步，请在本地运行 pnpm dev。",
      });
      return;
    }
    setTesting(true);
    setTestResult(null);
    try {
      await onSaveKeys(tokenInput.trim(), omdbInput.trim());
      const res = await fetch("/api/status?test=1", {
        headers: {
          ...(tokenInput.trim() ? { "x-tmdb-token": tokenInput.trim() } : {}),
          ...(omdbInput.trim() ? { "x-omdb-key": omdbInput.trim() } : {}),
        },
      });
      const data = (await res.json()) as ApiStatusResponse;
      if (data.db) setLiveDb(data.db);
      setTestResult({
        ok: !data.tmdbConfigured || data.tmdbLiveReachable,
        message: data.message,
      });
    } catch {
      setTestResult({
        ok: false,
        message: "连接测试请求失败，请确认本地开发服务正在运行。",
      });
    } finally {
      setTesting(false);
    }
  };

  const handleSync = async (action: "tmdb-sync" | "reseed") => {
    if (IS_STATIC_EXPORT) {
      setTestResult({
        ok: true,
        message:
          "GitHub Pages 为纯静态托管环境，服务端 SQLite 同步请通过本地 pnpm dev 或 pnpm run sync:tmdb 执行。",
      });
      return;
    }
    setSyncing(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/sync", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(tokenInput.trim() ? { "x-tmdb-token": tokenInput.trim() } : {}),
          ...(omdbInput.trim() ? { "x-omdb-key": omdbInput.trim() } : {}),
        },
        body: JSON.stringify({ action }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message: string;
        db?: DbStatusSummary;
      };
      if (data.db) setLiveDb(data.db);
      setTestResult({
        ok: Boolean(data.ok),
        message: data.message,
      });
      if (data.ok && onSyncComplete) {
        await onSyncComplete();
      }
    } catch {
      setTestResult({
        ok: false,
        message: "数据库同步请求失败。",
      });
    } finally {
      setSyncing(false);
    }
  };

  const handleClear = async () => {
    setTokenInput("");
    setOmdbInput("");
    setTestResult(null);
    await onSaveKeys("", "");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="datasource-modal-title"
    >
      <div
        className="animate-cinema-in relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0E1119] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5A93C]">
              <Database className="h-3.5 w-3.5" />
              <span>SQLite 持久化片库 &amp; 实时同步控制台</span>
            </div>
            <h2
              id="datasource-modal-title"
              className="mt-1 text-xl font-semibold text-[#F5F2EB]"
            >
              本地 SQLite 数据库 + TMDB 增量落库引擎
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭设置"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#A1A7B5] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* SQLite Persistence Status Grid */}
        <div className="mt-4 rounded-2xl border border-[#2DD4BF]/25 bg-[#101820] p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#F5F2EB]">
              <HardDrive className="h-4 w-4 text-[#2DD4BF]" />
              {dbInfo?.engine ?? "SQLite 3 (WAL 持久化)"}
              <code className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-[#99F6E4]">
                {dbInfo?.dbPath ?? "data/cineradar.db"}
              </code>
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                status?.tmdbConfigured
                  ? "bg-[#2CB67D]/15 text-[#4ADE80]"
                  : "bg-[#E5A93C]/15 text-[#F2C97D]"
              }`}
            >
              {IS_STATIC_EXPORT
                ? `GitHub Pages 静态展馆 (${status?.curatedCount ?? 230}部)`
                : status?.mode === "tmdb+omdb"
                  ? "SQLite + TMDB + OMDb"
                  : status?.mode === "tmdb"
                    ? "SQLite + TMDB 实时"
                    : `SQLite 持久化 (${dbInfo?.totalMovies ?? status?.curatedCount ?? 230}部)`}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-white/8 bg-black/30 px-3 py-2">
              <div className="text-[10px] text-[#7E8696]">已持久化影片</div>
              <div className="mt-0.5 font-mono text-lg font-bold text-[#F5F2EB]">
                {dbInfo?.totalMovies ?? status?.curatedCount ?? 230}
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-black/30 px-3 py-2">
              <div className="text-[10px] text-[#7E8696]">严选基准片库</div>
              <div className="mt-0.5 font-mono text-lg font-bold text-[#E5A93C]">
                {dbInfo?.curatedCount ?? status?.curatedCount ?? 230}
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-black/30 px-3 py-2">
              <div className="text-[10px] text-[#7E8696]">TMDB 增量入库</div>
              <div className="mt-0.5 font-mono text-lg font-bold text-[#2DD4BF]">
                {dbInfo?.syncedCount ?? 0}
              </div>
            </div>
          </div>

          {/* One-click DB Sync Controls */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={syncing}
              onClick={() => void handleSync("tmdb-sync")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2DD4BF]/40 bg-[#2DD4BF]/12 px-3 py-1.5 text-xs font-medium text-[#5EEAD4] transition-colors hover:bg-[#2DD4BF]/22 disabled:opacity-50"
            >
              {syncing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <CloudDownload className="h-3.5 w-3.5" />
              )}
              拉取 TMDB 新近高分冷门片并落库
            </button>

            <button
              type="button"
              disabled={syncing}
              onClick={() => void handleSync("reseed")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-[#CBD5E1] transition-colors hover:bg-white/10 disabled:opacity-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              刷新内置严选片库
            </button>
          </div>

          {/* CLI cron tip */}
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/6 bg-black/25 px-3 py-2 text-[11px] text-[#8D95A5]">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-[#E5A93C]" />
            <span>
              支持命令行 / Cron 定时任务离线同步：
              <code className="ml-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[#F2C97D]">
                pnpm run sync:tmdb
              </code>
            </span>
          </div>
        </div>

        {/* Recent Sync History Log */}
        {dbInfo?.lastSyncRuns && dbInfo.lastSyncRuns.length > 0 && (
          <div className="mt-4 rounded-2xl border border-white/8 bg-[#121622] p-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#A1A7B5]">
              <History className="h-3.5 w-3.5 text-[#E5A93C]" />
              <span>最近数据库同步记录（sync_runs）</span>
            </div>
            <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
              {dbInfo.lastSyncRuns.slice(0, 4).map((run) => (
                <div
                  key={run.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-black/25 px-2.5 py-1.5 text-[11px]"
                >
                  <span className="truncate text-[#CBD5E1]">{run.message}</span>
                  <span className="shrink-0 font-mono text-[10px] text-[#7E8696]">
                    {run.createdAt.slice(0, 16).replace("T", " ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* API Credentials Form */}
        <form onSubmit={handleSaveAndTest} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#D6D3CB]">
              <span className="inline-flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-[#22B8CF]" />
                TMDB API Key (v3) 或 Read Access Token (v4)
              </span>
              <a
                href="https://www.themoviedb.org/settings/api"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-[#22B8CF] hover:underline"
              >
                免费申请 →
              </a>
            </label>
            <input
              type="password"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="粘贴 TMDB API Key 或 Bearer Token（留空则使用本地 230 部 SQLite 片库）"
              className="w-full rounded-xl border border-white/12 bg-[#090B10] px-3.5 py-2.5 font-mono text-xs text-[#F5F2EB] placeholder:text-[#586073] focus:border-[#22B8CF]/60 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#D6D3CB]">
              <span className="inline-flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-[#F5C518]" />
                OMDb API Key（可选，同步时自动补全 IMDb / 烂番茄 / MTC）
              </span>
              <a
                href="https://www.omdbapi.com/apikey.aspx"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-[#F5C518] hover:underline"
              >
                免费申请 →
              </a>
            </label>
            <input
              type="password"
              value={omdbInput}
              onChange={(e) => setOmdbInput(e.target.value)}
              placeholder="可选：填入 OMDb Key 解锁全网电影实时五维评分落库"
              className="w-full rounded-xl border border-white/12 bg-[#090B10] px-3.5 py-2.5 font-mono text-xs text-[#F5F2EB] placeholder:text-[#586073] focus:border-[#F5C518]/60 focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2 text-[11px] text-[#8D95A5]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
            <span>
              所有搜索命中与增量同步的新片均自动写入服务端{" "}
              <code className="rounded bg-white/10 px-1 py-0.5 text-[#F2C97D]">
                data/cineradar.db
              </code>
              ，无需重复请求外网；定时同步推荐将密钥写入{" "}
              <code className="text-[#CBD5E1]">.env.local</code>。
            </span>
          </div>

          {testResult && (
            <div
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                testResult.ok
                  ? "border-[#2CB67D]/35 bg-[#2CB67D]/10 text-[#6EE7B7]"
                  : "border-rose-500/35 bg-rose-500/10 text-rose-300"
              }`}
            >
              {testResult.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={handleClear}
              className="rounded-xl border border-white/10 px-3.5 py-2 text-xs text-[#A1A7B5] transition-colors hover:border-white/25 hover:text-white"
            >
              仅使用本地 SQLite 片库
            </button>
            <button
              type="submit"
              disabled={testing}
              className="inline-flex items-center gap-2 rounded-xl bg-[#E5A93C] px-5 py-2.5 text-xs font-semibold text-[#0A0B0E] transition-all hover:bg-[#F2BE5C] disabled:opacity-60"
            >
              {testing ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  测试并保存…
                </>
              ) : (
                <>
                  <RefreshCw className="h-3.5 w-3.5" />
                  保存密钥并测试连接
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
