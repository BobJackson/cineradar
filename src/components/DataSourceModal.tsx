"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Database,
  KeyRound,
  Loader2,
  RefreshCw,
  ShieldCheck,
  X,
  AlertCircle,
} from "lucide-react";
import { ApiStatusResponse } from "@/types/movie";

interface DataSourceModalProps {
  open: boolean;
  onClose: () => void;
  tmdbToken: string;
  omdbKey: string;
  status: ApiStatusResponse | null;
  onSaveKeys: (tmdbToken: string, omdbKey: string) => Promise<void>;
}

export function DataSourceModal({
  open,
  onClose,
  tmdbToken,
  omdbKey,
  status,
  onSaveKeys,
}: DataSourceModalProps) {
  const [tokenInput, setTokenInput] = useState(tmdbToken);
  const [omdbInput, setOmdbInput] = useState(omdbKey);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  if (!open) return null;

  const handleSaveAndTest = async (e: React.FormEvent) => {
    e.preventDefault();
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
        className="animate-cinema-in relative w-full max-w-xl rounded-3xl border border-white/12 bg-[#0E1119] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5A93C]">
              <Database className="h-3.5 w-3.5" />
              <span>数据源与实时引擎配置</span>
            </div>
            <h2
              id="datasource-modal-title"
              className="mt-1 text-xl font-semibold text-[#F5F2EB]"
            >
              TMDB 实时接入 + 内置精选片库兜底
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

        {/* Active mode status card */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-[#141824] p-4 text-xs leading-relaxed">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#F5F2EB]">当前运行模式</span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                status?.tmdbConfigured
                  ? "bg-[#2CB67D]/15 text-[#4ADE80]"
                  : "bg-[#E5A93C]/15 text-[#F2C97D]"
              }`}
            >
              {status?.mode === "tmdb+omdb"
                ? "TMDB + OMDb 双引擎"
                : status?.mode === "tmdb"
                  ? "TMDB 实时模式"
                  : `内置严选片库 (${status?.curatedCount ?? 43}部)`}
            </span>
          </div>
          <p className="mt-2 text-[#A1A7B5]">
            {status?.message ||
              "无需任何 API Key 即可完整体验五平台雷达、冷门遗珠象限和口碑分歧榜；填入 TMDB Key 后立即解锁全网实时海量电影检索与官方海报。"}
          </p>
        </div>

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
              placeholder="粘贴 TMDB API Key 或 Bearer Token（留空则使用内置片库）"
              className="w-full rounded-xl border border-white/12 bg-[#090B10] px-3.5 py-2.5 font-mono text-xs text-[#F5F2EB] placeholder:text-[#586073] focus:border-[#22B8CF]/60 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#D6D3CB]">
              <span className="inline-flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-[#F5C518]" />
                OMDb API Key（可选，用于实时补全 IMDb / 烂番茄 / MTC）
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
              placeholder="可选：填入 OMDb Key 解锁全网电影实时五维评分补全"
              className="w-full rounded-xl border border-white/12 bg-[#090B10] px-3.5 py-2.5 font-mono text-xs text-[#F5F2EB] placeholder:text-[#586073] focus:border-[#F5C518]/60 focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5 text-[11px] text-[#8D95A5]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
            <span>
              密钥仅缓存在当前浏览器本地，通过 Next.js 服务端代理请求外部接口；生产部署推荐直接写入项目根目录的{" "}
              <code className="rounded bg-white/10 px-1 py-0.5 text-[#F2C97D]">
                .env.local
              </code>{" "}
              （参考 <code className="text-[#CBD5E1]">.env.example</code>）。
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

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleClear}
              className="rounded-xl border border-white/10 px-3.5 py-2 text-xs text-[#A1A7B5] transition-colors hover:border-white/25 hover:text-white"
            >
              恢复内置片库模式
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
                  保存并测试连接
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
