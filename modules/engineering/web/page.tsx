import { useMemo, useState } from "react";
import { edgeTtl } from "@aihot/web/lib/api.server";
import { L, localeOf, translator, useT } from "@aihot/web/lib/i18n";
import { Link } from "@aihot/web/lib/link";
import { pageMeta } from "@aihot/web/lib/seo";
import { IconArrowUpRight, IconSearch } from "@aihot/web/components/icons";
import { PhoneBar } from "@aihot/web/components/shell/PhoneBar";
import type { Screen } from "@aihot/web/components/shell/screens";
import {
  ENGINEERING_CHAPTERS,
  ENGINEERING_TRACKS,
  searchEngineeringChapters,
} from "../data.ts";

export const handle: Screen = {
  tab: "engineering",
  home: "engineering",
  name: L("AI 与工程", "AI & Engineering"),
};

export function headers() {
  return edgeTtl(300);
}

export function meta({ location }: { location: { pathname: string } }) {
  const locale = localeOf(location.pathname);
  const t = translator(locale);
  return pageMeta({
    locale,
    title: t(
      "AI 与工程 · 系统教程图谱",
      "AI & Engineering Atlas",
    ),
    description: t(
      `涵盖数学、机器学习、AI 软件与 AI 硬件共 ${ENGINEERING_TRACKS.length} 大方向、${ENGINEERING_CHAPTERS.length} 篇系统深度教程，与实时 AI 行业教程动态无缝衔接。`,
      `${ENGINEERING_CHAPTERS.length} structured chapters across ${ENGINEERING_TRACKS.length} tracks covering math, ML, AI software/infra, and AI hardware.`,
    ),
    path: "/engineering",
  });
}

export default function EngineeringAtlasPage() {
  const t = useT();
  const [selectedTrack, setSelectedTrack] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      searchEngineeringChapters({
        track: selectedTrack === "all" ? null : selectedTrack,
        q: query,
      }),
    [selectedTrack, query],
  );

  const trackCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const ch of ENGINEERING_CHAPTERS) {
      map.set(ch.trackId, (map.get(ch.trackId) ?? 0) + 1);
    }
    return map;
  }, []);

  return (
    <div className="mx-auto max-w-[var(--page-max-wide)] pb-12">
      <PhoneBar title={t("AI 与工程", "AI & Engineering")} />

      <header className="pb-5 pt-1 lg:pb-6 lg:pt-2">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="text-ui-caption font-semibold tracking-[0.06em] text-accent">
              AI &amp; ENGINEERING ATLAS
            </p>
            <h1
              data-page-title=""
              className="mt-1 text-ui-title-5 font-bold leading-[1.25] tracking-[-0.01em] text-ink lg:text-ui-heading-lg-sm"
            >
              {t("AI 与工程 · 系统教程图谱", "AI & Engineering Atlas")}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/atlas"
              className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line bg-surface px-3 text-ui-body-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span>{t("全景目录", "Full Atlas")}</span>
              <IconArrowUpRight size={14} />
            </a>
            <a
              href="/engineering/showcase"
              className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line bg-surface px-3 text-ui-body-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span>{t("圆弧导览", "Arc Showcase")}</span>
              <IconArrowUpRight size={14} />
            </a>
            <a
              href="/studio"
              className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line bg-surface px-3 text-ui-body-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span>{t("路线与算力", "Roadmap & Compute")}</span>
              <IconArrowUpRight size={14} />
            </a>
            <Link
              to="/all?category=tip"
              className="inline-flex h-9 items-center gap-1.5 rounded-control bg-accent/10 px-3 text-ui-body-sm font-semibold text-accent transition-colors hover:bg-accent/15"
            >
              <span>{t("实时教程动态", "Live Tutorials Feed")}</span>
            </Link>
          </div>
        </div>

        <p className="mt-2.5 max-w-[68ch] text-ui-body text-ink-3">
          {t(
            `共 ${ENGINEERING_TRACKS.length} 大板块、${ENGINEERING_CHAPTERS.length} 篇深度工程章节，覆盖数理根基、现代架构、分布式训推 Infra、多模态、Agent 与 CUDA/Triton/NCCL。点击任意章节直接进入原版精排阅读，全部章节也已索引至站内「教程」检索与 MCP。`,
            `${ENGINEERING_CHAPTERS.length} deep-dive chapters across ${ENGINEERING_TRACKS.length} tracks from math & ML to distributed training/serving, multimodal, agents, and CUDA/Triton/NCCL. Every chapter is also indexed in site search and MCP.`,
          )}
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={t("知识方向筛选", "Filter by track")}>
            <button
              type="button"
              role="tab"
              aria-selected={selectedTrack === "all"}
              onClick={() => setSelectedTrack("all")}
              className={`h-8 rounded-full px-3 text-ui-caption font-medium transition-colors ${
                selectedTrack === "all"
                  ? "bg-ink text-surface"
                  : "bg-bg-sunk text-ink-3 hover:text-ink"
              }`}
            >
              {t(`全部 (${ENGINEERING_CHAPTERS.length})`, `All (${ENGINEERING_CHAPTERS.length})`)}
            </button>
            {ENGINEERING_TRACKS.map((track) => {
              const active = selectedTrack === track.id;
              const count = trackCounts.get(track.id) ?? 0;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTrack(track.id)}
                  className={`h-8 rounded-full px-3 text-ui-caption font-medium transition-colors ${
                    active
                      ? "bg-ink text-surface"
                      : "bg-bg-sunk text-ink-3 hover:text-ink"
                  }`}
                >
                  {track.shortTitle} ({count})
                </button>
              );
            })}
          </div>

          <label className="relative block w-full sm:w-64">
            <span className="sr-only">{t("检索章节", "Search chapters")}</span>
            <IconSearch size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-4" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("搜 SVD、RoPE、FSDP、NCCL…", "Search SVD, RoPE, FSDP, NCCL...")}
              className="h-9 w-full rounded-control border border-line bg-surface pl-9 pr-3 text-ui-body-sm text-ink placeholder:text-ink-4 focus:border-accent focus:outline-none"
            />
          </label>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-ui-body font-medium text-ink">
            {t("没有找到匹配的教程章节", "No matching chapters found")}
          </p>
          <p className="mt-1 text-ui-body-sm text-ink-3">
            {t("试试切换方向或输入更短的技术关键词，例如 Transformer、量化、RAG、Triton。", "Try switching tracks or using shorter keywords like Transformer, quantization, RAG, or Triton.")}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTrack("all");
              setQuery("");
            }}
            className="mt-4 inline-flex h-9 items-center rounded-control bg-bg-sunk px-4 text-ui-body-sm font-medium text-ink hover:text-accent"
          >
            {t("重置筛选", "Reset filters")}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {filtered.map((ch) => (
            <a
              key={ch.path}
              href={ch.path}
              className="card card-hover group flex flex-col justify-between p-4 lg:p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-ui-caption text-ink-4">
                  <span className="inline-flex items-center gap-1.5 font-medium text-accent">
                    <span>{ch.trackNumber}</span>
                    <span>·</span>
                    <span>{ch.tag}</span>
                  </span>
                  <span className="shrink-0">{ch.readingTime}</span>
                </div>
                <h2 className="mt-1.5 text-ui-body-lg font-bold leading-[1.35] text-ink transition-colors group-hover:text-accent">
                  {ch.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-ui-body-sm leading-[1.6] text-ink-3">
                  {ch.summary}
                </p>
                {ch.keyPoints.length > 0 && (
                  <ul className="mt-3 space-y-1 border-t border-line-soft pt-2.5 text-ui-caption leading-[1.5] text-ink-3">
                    {ch.keyPoints.slice(0, 2).map((point) => (
                      <li key={point} className="line-clamp-1">
                        · {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between pt-1 text-ui-caption font-medium text-ink-4">
                <span>{ch.trackTitle} / {ch.subtrackTitle}</span>
                <span className="inline-flex items-center gap-0.5 text-accent">
                  {t("进入阅读", "Read chapter")}
                  <IconArrowUpRight size={13} />
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
