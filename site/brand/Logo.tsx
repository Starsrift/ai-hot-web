// FrontierPulse 品牌字标与脉冲棱镜图标：适配 180px 侧栏宽度，并在加载时可旋转。
import { SITE } from "../site.ts";

export function Wordmark({ size = 24, className = "", title = SITE.name }: { size?: number; className?: string; title?: string }) {
  return (
    <span
      className={`inline-flex items-center font-black leading-none tracking-[-0.035em] ${className}`}
      style={{ fontSize: Math.round(size * 0.72) }}
      aria-label={title}
      role="img"
    >
      <span aria-hidden="true" className="mr-[0.32em] inline-flex size-[0.95em] shrink-0 items-center justify-center text-accent">
        <svg viewBox="0 0 24 24" className="size-full" fill="none">
          <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M12 6.8L13.5 10.5L17.2 12L13.5 13.5L12 17.2L10.5 13.5L6.8 12L10.5 10.5Z" fill="currentColor" />
        </svg>
      </span>
      <span aria-hidden="true">Frontier</span>
      <span aria-hidden="true" className="text-accent">Pulse</span>
    </span>
  );
}

/** Hexagonal pulse mark; spinning, it acts as the site loader. */
export function RingMark({ className = "", spinning = false }: { className?: string; spinning?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <g style={spinning ? { transformOrigin: "12px 12px", animation: "spin-slow 1.1s linear infinite" } : undefined}>
        <polygon
          points="12,2.5 20.2,7.25 20.2,16.75 12,21.5 3.8,16.75 3.8,7.25"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
          strokeDasharray={spinning ? "38 14" : undefined}
        />
      </g>
      <path d="M12 7.2L13.4 10.6L16.8 12L13.4 13.4L12 16.8L10.6 13.4L7.2 12L10.6 10.6Z" fill="currentColor" />
    </svg>
  );
}
