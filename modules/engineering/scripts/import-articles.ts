// Idempotently imports all 30 AI & Engineering Atlas chapters into AIHOT's `tip` (教程) category
// as a first-party external source with full-text search enabled, without calling any LLM.
// Run inside the api/worker container: node modules/engineering/scripts/import-articles.ts
import { config } from "@aihot/backend/config";
import { closeDb, sql } from "@aihot/backend/db";
import { sha256 } from "@aihot/backend/lib/ids";
import { publishArticle } from "@aihot/backend/publication/publish";
import { ENGINEERING_CHAPTERS, type FlatEngineeringChapter } from "../data.ts";

const SOURCE_ID = "ext-ai-and-engineering";
const BASE_PUBLISHED_MS = Date.parse("2026-11-28T12:00:00.000Z");

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function topicTagsFor(ch: FlatEngineeringChapter): string[] {
  const tags = new Set<string>(["教程/实践"]);
  const text = `${ch.trackId} ${ch.subtrackTitle} ${ch.tag} ${ch.title} ${ch.summary}`.toLowerCase();
  if (/pretrain|posttrain|训练|data|数据|scaling|优化器|微调|sft|dpo|grpo|rl/.test(text)) tags.add("数据/训练");
  if (/推理|inference|serving|pagedattention|quant|量化|flashattention|kv/.test(text)) tags.add("推理");
  if (/infra|分布式|cuda|triton|nccl|gpu|硬件|os|体系结构|部署|工程|算子/.test(text)) tags.add("部署/工程");
  if (/cuda|triton|nccl|gpu|硬件|芯片|互联|sm|tensor/.test(text)) tags.add("算力/芯片");
  if (/多模态|vlm|omni|diffusion|video|clip|视觉|视频|语音/.test(text)) tags.add("多模态");
  if (/rag|检索|向量|上下文/.test(text)) tags.add("RAG");
  if (/agent|mcp|工具|规划|沙箱/.test(text)) tags.add("Agent");
  if (/mcp/.test(text)) tags.add("MCP/工具调用");
  return [...tags];
}

function renderChapterBody(ch: FlatEngineeringChapter, chapterUrl: string): { bodyText: string; bodyHtml: string } {
  const textParts: string[] = [
    `【${ch.trackTitle} · ${ch.tag}】${ch.title}（阅读约 ${ch.readingTime}）`,
    ch.summary,
  ];
  const htmlParts: string[] = [
    `<p><strong>所属方向：</strong>${escapeHtml(ch.trackTitle)} / ${escapeHtml(ch.subtrackTitle)}（${escapeHtml(ch.tag)} · 阅读约 ${escapeHtml(ch.readingTime)}）· <a href="${escapeHtml(chapterUrl)}">打开 AI 与工程原版精排页面 ↗</a></p>`,
    `<p>${escapeHtml(ch.summary)}</p>`,
  ];

  if (ch.keyPoints.length > 0) {
    textParts.push("核心要点：", ...ch.keyPoints.map((p) => `- ${p}`));
    htmlParts.push(
      "<h2>核心要点</h2>",
      `<ul>${ch.keyPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`,
    );
  }

  for (const sec of ch.sections) {
    textParts.push(sec.heading);
    htmlParts.push(`<h2>${escapeHtml(sec.heading)}</h2>`);
    for (const para of sec.paragraphs ?? []) {
      textParts.push(para);
      htmlParts.push(`<p>${escapeHtml(para)}</p>`);
    }
    if (sec.bullets && sec.bullets.length > 0) {
      textParts.push(...sec.bullets.map((b) => `- ${b}`));
      htmlParts.push(`<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`);
    }
    if (sec.callout) {
      textParts.push(`${sec.callout.title}：${sec.callout.text}`);
      htmlParts.push(`<blockquote><p><strong>${escapeHtml(sec.callout.title)}</strong></p><p>${escapeHtml(sec.callout.text)}</p></blockquote>`);
    }
    if (sec.code) {
      textParts.push(sec.code.label, sec.code.snippet);
      htmlParts.push(`<p><strong>${escapeHtml(sec.code.label)}</strong></p><pre><code>${escapeHtml(sec.code.snippet)}</code></pre>`);
    }
  }

  return {
    bodyText: textParts.join("\n\n"),
    bodyHtml: htmlParts.join("\n"),
  };
}

async function main() {
  const origin = config.siteUrl.replace(/\/+$/, "");

  await sql`
    INSERT INTO sources (id, name, kind, config, tier, owner_entity_id, participation_mode, interval_minutes, tags, site_fulltext, syndicate_fulltext, enabled, next_fetch_at)
    VALUES (${SOURCE_ID}, ${"AI 与工程"}, ${"external"}, ${sql.json({} as never)}, ${"T1"}, ${null}, ${"editorial"}, ${1440}, ${["官方", "教程"]}, ${true}, ${true}, ${true}, now())
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name,
      tier = EXCLUDED.tier,
      participation_mode = EXCLUDED.participation_mode,
      tags = EXCLUDED.tags,
      site_fulltext = true,
      syndicate_fulltext = true,
      enabled = true,
      updated_at = now()`;

  let imported = 0;
  let publishedCount = 0;
  const total = ENGINEERING_CHAPTERS.length;

  for (const ch of ENGINEERING_CHAPTERS) {
    const articleId = `eng-${ch.id}`;
    const identityKey = `engineering:${ch.trackId}/${ch.id}`;
    const url = `${origin}${ch.path}`;
    const publishedAt = new Date(BASE_PUBLISHED_MS + (total - ch.order + 1) * 60_000);
    const { bodyText, bodyHtml } = renderChapterBody(ch, url);
    const contentHash = sha256(`${url}\n${ch.title}\n${ch.summary}\n${bodyText}`);
    const tags = topicTagsFor(ch);
    const reasonZh = `AI 与工程系统教程（${ch.trackTitle} · ${ch.tag}，约 ${ch.readingTime}）`;

    await sql`
      INSERT INTO articles (
        id, source_id, identity_key, url, title, language,
        published_at, published_at_claim, discovered_at, timeline_at,
        backfill, backfill_reason, revision, content_hash,
        excerpt, body_text, body_html, body_status,
        grouped_at, processing_state, grouping_status, selection_adds_value
      )
      VALUES (
        ${articleId}, ${SOURCE_ID}, ${identityKey}, ${url}, ${ch.title}, ${"zh"},
        ${publishedAt}, ${publishedAt}, ${publishedAt}, ${publishedAt},
        ${true}, ${"engineering_atlas_import"}, ${1}, ${contentHash},
        ${ch.summary}, ${bodyText}, ${bodyHtml}, ${"ok"},
        ${publishedAt}, ${"analyzed"}, ${"complete"}, ${true}
      )
      ON CONFLICT (id) DO UPDATE SET
        url = EXCLUDED.url,
        title = EXCLUDED.title,
        published_at = EXCLUDED.published_at,
        published_at_claim = EXCLUDED.published_at_claim,
        timeline_at = EXCLUDED.timeline_at,
        content_hash = EXCLUDED.content_hash,
        excerpt = EXCLUDED.excerpt,
        body_text = EXCLUDED.body_text,
        body_html = EXCLUDED.body_html,
        body_status = 'ok',
        processing_state = 'analyzed',
        grouping_status = 'complete',
        grouped_at = EXCLUDED.grouped_at,
        selection_adds_value = true,
        updated_at = now()`;

    const [existingAnalysis] = await sql<{ id: number }[]>`
      SELECT id FROM analyses WHERE article_id = ${articleId} AND origin = 'rule' ORDER BY id DESC LIMIT 1`;

    if (existingAnalysis) {
      await sql`
        UPDATE analyses SET
          input_revision = 1,
          model = ${"engineering-atlas"},
          prompt_version = ${"engineering-v1"},
          relevance = ${"pass"},
          category = ${"tip"},
          tags = ${tags},
          subjects = ${[] as string[]},
          title_zh = ${ch.title},
          summary_zh = ${ch.summary},
          reason_zh = ${reasonZh},
          score = ${85},
          selected = ${false},
          output = ${sql.json({ trackId: ch.trackId, tag: ch.tag, readingTime: ch.readingTime } as never)}
        WHERE id = ${existingAnalysis.id}`;
    } else {
      await sql`
        INSERT INTO analyses (
          article_id, input_revision, origin, model, prompt_version, receipt_ids,
          relevance, category, tags, subjects, title_zh, summary_zh, reason_zh, score, selected, output
        )
        VALUES (
          ${articleId}, ${1}, ${"rule"}, ${"engineering-atlas"}, ${"engineering-v1"}, ${[] as number[]},
          ${"pass"}, ${"tip"}, ${tags}, ${[] as string[]}, ${ch.title}, ${ch.summary}, ${reasonZh}, ${85}, ${false},
          ${sql.json({ trackId: ch.trackId, tag: ch.tag, readingTime: ch.readingTime } as never)}
        )`;
    }

    const res = await publishArticle(articleId, { releasedAt: publishedAt });
    imported += 1;
    if (res && res.visibility === "public") publishedCount += 1;
  }

  console.log(JSON.stringify({ sourceId: SOURCE_ID, origin, imported, publishedCount }));
}

try {
  await main();
} finally {
  await closeDb();
}
