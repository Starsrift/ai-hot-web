import catalogJson from "./catalog.json" with { type: "json" };

export interface EngineeringCode {
  lang: string;
  label: string;
  snippet: string;
}

export interface EngineeringCallout {
  type: string;
  title: string;
  text: string;
}

export interface EngineeringSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: EngineeringCallout;
  code?: EngineeringCode;
}

export interface EngineeringChapter {
  id: string;
  title: string;
  tag: string;
  readingTime: string;
  summary: string;
  keyPoints: string[];
  isPlaceholder?: boolean;
  sections: EngineeringSection[];
}

export interface EngineeringSubtrack {
  id: string;
  code: string;
  title: string;
  description: string;
  chapters: EngineeringChapter[];
}

export interface EngineeringTrack {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  badge: string;
  accent: string;
  summary: string;
  subtracks: EngineeringSubtrack[];
}

export interface FlatEngineeringChapter extends EngineeringChapter {
  trackId: string;
  trackNumber: string;
  trackTitle: string;
  trackShortTitle: string;
  subtrackId: string;
  subtrackCode: string;
  subtrackTitle: string;
  path: string;
  order: number;
}

const raw = catalogJson as { tracks: EngineeringTrack[] };

export const ENGINEERING_TRACKS: readonly EngineeringTrack[] = raw.tracks;

export const ENGINEERING_CHAPTERS: readonly FlatEngineeringChapter[] = (() => {
  const list: FlatEngineeringChapter[] = [];
  let order = 0;
  for (const track of ENGINEERING_TRACKS) {
    for (const subtrack of track.subtracks) {
      for (const chapter of subtrack.chapters) {
        order += 1;
        list.push({
          ...chapter,
          trackId: track.id,
          trackNumber: track.number,
          trackTitle: track.title,
          trackShortTitle: track.shortTitle,
          subtrackId: subtrack.id,
          subtrackCode: subtrack.code,
          subtrackTitle: subtrack.title,
          path: `/${track.id}/${chapter.id}`,
          order,
        });
      }
    }
  }
  return list;
})();

export function chapterSearchHaystack(ch: FlatEngineeringChapter): string {
  const sectionText = ch.sections
    .flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? []), s.callout?.title ?? "", s.callout?.text ?? "", s.code?.label ?? ""])
    .join(" ");
  return [ch.trackTitle, ch.subtrackTitle, ch.tag, ch.title, ch.summary, ...ch.keyPoints, sectionText].join(" ").toLowerCase();
}

const INDEXED_CHAPTERS = ENGINEERING_CHAPTERS.map((ch) => ({ ch, haystack: chapterSearchHaystack(ch) }));

export function searchEngineeringChapters(opts: { track?: string | null; q?: string | null; limit?: number } = {}): FlatEngineeringChapter[] {
  const track = opts.track?.trim().toLowerCase() || null;
  const terms = (opts.q ?? "")
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const matched: FlatEngineeringChapter[] = [];
  for (const { ch, haystack } of INDEXED_CHAPTERS) {
    if (track && ch.trackId !== track) continue;
    if (terms.length > 0 && !terms.every((term) => haystack.includes(term))) continue;
    matched.push(ch);
  }
  return opts.limit && opts.limit > 0 ? matched.slice(0, opts.limit) : matched;
}

export function formatEngineeringMarkdown(baseUrl: string, chapters: readonly FlatEngineeringChapter[], query?: { track?: string | null; q?: string | null }): string {
  const origin = baseUrl.replace(/\/+$/, "");
  const lines: string[] = [
    "# AI 与工程 · 系统教程图谱",
    "",
    `共收录 ${ENGINEERING_TRACKS.length} 大方向、${ENGINEERING_CHAPTERS.length} 篇深度章节。图谱入口：${origin}/engineering（全景目录：${origin}/atlas，路线与算力：${origin}/studio）。`,
  ];
  if (query?.track || query?.q) {
    const cond = [query.track ? `方向=${query.track}` : null, query.q ? `关键词=${query.q}` : null].filter(Boolean).join("，");
    lines.push("", `当前筛选（${cond}）命中 ${chapters.length} 篇：`);
  } else {
    lines.push("", `全部 ${chapters.length} 篇章节目录：`);
  }
  if (chapters.length === 0) {
    lines.push("", "未找到匹配的教程章节，可换用更短的关键词（如 SVD、RoPE、FSDP、FlashAttention、NCCL、RAG、Agent）或清空筛选。");
    return lines.join("\n");
  }
  for (const ch of chapters) {
    lines.push(
      "",
      `## [${ch.tag}] ${ch.title}`,
      `- 所属方向：${ch.trackTitle} / ${ch.subtrackTitle} · 阅读时长：${ch.readingTime}`,
      `- 章节地址：${origin}${ch.path}`,
      `- 摘要：${ch.summary}`,
    );
    if (ch.keyPoints.length > 0) {
      lines.push(`- 核心要点：${ch.keyPoints.slice(0, 3).join("；")}`);
    }
  }
  return lines.join("\n");
}
