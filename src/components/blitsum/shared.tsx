import { ArrowRight } from "lucide-react";
import {
  BlitsumMark,
  ChatGPTIcon,
  ClaudeIcon,
  GeminiIcon,
  PerplexityIcon,
  SearchConsoleIcon,
  GoogleAnalyticsIcon,
  GitHubIcon,
  GmailIcon,
} from "./brand-icons";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

export const engines = [
  { name: "ChatGPT", Icon: ChatGPTIcon, rank: 3, delta: 2 },
  { name: "Claude", Icon: ClaudeIcon, rank: 2, delta: 1 },
  { name: "Gemini", Icon: GeminiIcon, rank: 4, delta: 3 },
  { name: "Perplexity", Icon: PerplexityIcon, rank: 1, delta: 1 },
];
export const connectors = [
  { name: "Google Search Console", Icon: SearchConsoleIcon },
  { name: "Google Analytics", Icon: GoogleAnalyticsIcon },
  { name: "GitHub", Icon: GitHubIcon },
  { name: "Gmail", Icon: GmailIcon },
];
export function joinBeta() {
  document.getElementById("hero-email")?.focus({ preventScroll: true });
  document.getElementById("join")?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "center",
  });
}
export function Logo() {
  return (
    <span className="wordmark">
      <BlitsumMark className="logo-symbol" />
      blitsum<span className="logo-period">.</span>
    </span>
  );
}
export function BetaLink({ label = "Join the private beta" }: { label?: string }) {
  return (
    <Button variant="link" className="beta-link" onClick={joinBeta}>
      {label}
      <ArrowRight />
    </Button>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
export function WindowBar({ title }: { title: string }) {
  return (
    <div className="window-bar">
      <span className="window-dots">
        <i />
        <i />
        <i />
      </span>
      <span>{title}</span>
      <span className="demo-label">PRODUCT PREVIEW</span>
    </div>
  );
}
export function TrendChart({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`trend-chart ${compact ? "compact-chart" : ""}`}>
      <div className="chart-y">
        <span>100</span>
        <span>75</span>
        <span>50</span>
        <span>25</span>
      </div>
      <svg
        viewBox="0 0 600 150"
        preserveAspectRatio="none"
        role="img"
        aria-label="Illustrative visibility score rising from 28 to 84 over six weeks"
      >
        <defs>
          <linearGradient id={compact ? "area-small" : "area-large"} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-line)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--chart-line)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[20, 60, 100, 140].map((y) => (
          <line key={y} x1="0" x2="600" y1={y} y2={y} className="chart-grid" />
        ))}
        <path
          d="M0 130 C25 132 40 107 75 109 S125 118 150 95 S190 112 225 78 S270 92 300 64 S345 80 375 50 S420 60 450 32 S505 46 525 23 S570 32 600 7 L600 150 L0 150Z"
          fill={`url(#${compact ? "area-small" : "area-large"})`}
        />
        <path
          className="chart-line"
          d="M0 130 C25 132 40 107 75 109 S125 118 150 95 S190 112 225 78 S270 92 300 64 S345 80 375 50 S420 60 450 32 S505 46 525 23 S570 32 600 7"
        />
        <circle cx="600" cy="7" r="3.5" className="chart-end" />
      </svg>
      <div className="chart-x">
        <span>Oct 1</span>
        <span>Oct 8</span>
        <span>Oct 15</span>
        <span>Oct 22</span>
        <span>Oct 29</span>
        <span>Nov 5</span>
      </div>
    </div>
  );
}
