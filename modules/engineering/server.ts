import { z } from "zod";
import { config } from "@aihot/backend/config";
import { defineServerModule } from "@aihot/backend/modules";
import {
  ENGINEERING_CHAPTERS,
  ENGINEERING_TRACKS,
  formatEngineeringMarkdown,
  searchEngineeringChapters,
} from "./data.ts";

const SEARCH_INPUT = z.strictObject({
  q: z.string().max(120).optional().describe("Optional keyword filter (e.g. SVD, RoPE, FlashAttention, FSDP, NCCL, RAG, Agent). Omit to list chapters."),
  track: z
    .enum(["mathematics", "machine-learning", "ai-software", "ai-hardware", "hardware-engineering"])
    .optional()
    .describe("Optional track filter: mathematics, machine-learning, ai-software, ai-hardware, or hardware-engineering."),
  limit: z.number().int().min(1).max(30).default(15).describe("Maximum number of chapters to return (1–30)."),
});

export default defineServerModule({
  name: "engineering",

  http(app) {
    app.get("/api/v1/engineering", async (req, reply) => {
      const q = (req.query as Record<string, string | undefined>).q ?? null;
      const track = (req.query as Record<string, string | undefined>).track ?? null;
      const origin = config.siteUrl;
      const chapters = searchEngineeringChapters({ track, q }).map((ch) => ({
        id: ch.id,
        order: ch.order,
        trackId: ch.trackId,
        trackTitle: ch.trackTitle,
        subtrackCode: ch.subtrackCode,
        subtrackTitle: ch.subtrackTitle,
        tag: ch.tag,
        title: ch.title,
        readingTime: ch.readingTime,
        summary: ch.summary,
        keyPoints: ch.keyPoints,
        url: `${origin}${ch.path}`,
        path: ch.path,
      }));
      reply.header("Cache-Control", "public, max-age=300, must-revalidate");
      return {
        schemaVersion: 1,
        links: {
          overview: `${origin}/engineering`,
          atlas: `${origin}/atlas`,
          studio: `${origin}/studio`,
          showcase: `${origin}/engineering/showcase`,
        },
        tracks: ENGINEERING_TRACKS.map((t) => ({
          id: t.id,
          number: t.number,
          title: t.title,
          shortTitle: t.shortTitle,
          badge: t.badge,
          summary: t.summary,
          subtracksCount: t.subtracks.length,
          chaptersCount: t.subtracks.reduce((sum, s) => sum + s.chapters.length, 0),
        })),
        total: chapters.length,
        chapters,
      };
    });
  },

  agent: {
    abilities: [
      {
        path: "/engineering",
        title: "AI 与工程系统教程",
        ask: "查询数学、机器学习、AI 软件（预训练/后训练/Infra/多模态/RAG/Agent）与 AI 硬件（CUDA/Triton/NCCL）系统教程目录",
        answer: async () => formatEngineeringMarkdown(config.siteUrl, ENGINEERING_CHAPTERS),
        etagPrefix: "agent-engineering",
        cacheControl: "public, max-age=300, must-revalidate",
        mcp: {
          tool: "search_engineering",
          use: "for evergreen AI & Engineering textbook chapters (math, ML, LLM training/inference infra, CUDA/Triton/NCCL, RAG/Agents)",
          description:
            "Search or list the evergreen AI & Engineering Atlas chapters (30 chapters across mathematics, machine learning, AI software/infra/multimodal/agents, and AI hardware/CUDA/Triton/NCCL). Not restricted to a 7-day news window.",
          input: SEARCH_INPUT,
          run: async (rawArgs) => {
            const args = SEARCH_INPUT.parse(rawArgs);
            const chapters = searchEngineeringChapters({ track: args.track, q: args.q, limit: args.limit });
            const origin = config.siteUrl;
            return {
              text: formatEngineeringMarkdown(origin, chapters, { track: args.track, q: args.q }),
              structured: {
                query: { track: args.track ?? null, q: args.q ?? null, limit: args.limit },
                total: chapters.length,
                chapters: chapters.map((ch) => ({
                  id: ch.id,
                  trackId: ch.trackId,
                  trackTitle: ch.trackTitle,
                  tag: ch.tag,
                  title: ch.title,
                  readingTime: ch.readingTime,
                  summary: ch.summary,
                  keyPoints: ch.keyPoints,
                  url: `${origin}${ch.path}`,
                })),
              },
            };
          },
        },
      },
    ],
  },

  llms() {
    const origin = config.siteUrl;
    return {
      pages: [
        `- [AI 与工程系统教程](${origin}/engineering)：数学、机器学习、AI 软件与 AI 硬件共 ${ENGINEERING_CHAPTERS.length} 篇深度教程（全景目录 ${origin}/atlas、路线与算力 ${origin}/studio）`,
      ],
      api: [
        `- \`GET ${origin}/api/v1/engineering\`（可选 \`track\`、\`q\`）：查询 AI 与工程系统教程目录与章节链接`,
      ],
    };
  },

  sitemap: {
    entries: async () => [
      { loc: "/engineering", changefreq: "weekly", priority: 0.8 },
      { loc: "/atlas", changefreq: "weekly", priority: 0.8 },
      { loc: "/studio", changefreq: "weekly", priority: 0.7 },
      ...ENGINEERING_CHAPTERS.map((ch) => ({
        loc: ch.path,
        changefreq: "monthly",
        priority: 0.7,
      })),
    ],
  },
});
