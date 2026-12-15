import type { SVGProps } from "react";
import { SITE } from "@aihot/site";
import { defineWebModule } from "@aihot/web/modules";
import { L } from "@aihot/web/lib/i18n";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function IconBook({ size = 18, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M4 5.5A2.5 2.5 0 016.5 3H20v16.5H6.5A2.5 2.5 0 004 22V5.5z" />
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M8.5 7.5h7M8.5 11h5" />
    </svg>
  );
}

export default defineWebModule({
  name: "engineering",
  sidebar: {
    sectionKey: "engineering",
    section: L("知识图谱", "Atlas"),
    items: [
      {
        to: "/engineering",
        label: L("AI 与工程", "AI & Engineering"),
        icon: IconBook,
        covers: ["/atlas", "/studio", "/mathematics", "/machine-learning", "/ai-software", "/ai-hardware", "/hardware-engineering"],
      },
    ],
  },
  tabs: [
    {
      key: "engineering",
      to: "/engineering",
      label: L("教程", "Atlas"),
      icon: IconBook,
      covers: ["/atlas", "/studio", "/mathematics", "/machine-learning", "/ai-software", "/ai-hardware", "/hardware-engineering"],
    },
  ],
  tools: [
    {
      to: "/engineering",
      label: L("AI 与工程图谱", "AI & Engineering Atlas"),
      icon: <IconBook size={20} />,
    },
  ],
  agent: async () => ({
    default: {
      tools: [
        {
          name: `${SITE.mcpPrefix}_search_engineering`,
          does: L("检索「AI 与工程」全部 30 篇系统教程（不受 7 天新闻窗口限制）", "Search all 30 evergreen AI & Engineering chapters (no 7-day window)"),
          ask: L("CUDA 合并访存或 FlashAttention 教程在哪看？", "Find tutorials on CUDA coalesced memory or FlashAttention"),
        },
      ],
      api: {
        group: L("系统教程（AI 与工程）", "AI & Engineering Atlas"),
        rows: [
          ["/api/v1/engineering", L("获取或检索全部 30 篇系统教程（支持 track、q 参数）", "List or search all 30 textbook chapters (track, q)"), L("随图谱更新", "On atlas update")],
          ["/api/v1/agent/engineering", L("Agent Markdown 格式的系统教程完整目录", "Agent Markdown catalog of all textbook chapters"), L("随图谱更新", "On atlas update")],
        ],
      },
    },
  }),
});
