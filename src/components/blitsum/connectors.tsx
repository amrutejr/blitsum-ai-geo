import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, GitBranch, GitPullRequest, Pause, Play } from "lucide-react";
import { SectionHeading } from "./shared";
import { BlitsumMark, GitHubIcon, GoogleAnalyticsIcon, SearchConsoleIcon } from "./brand-icons";

const tools = [
  {
    name: "GitHub",
    Icon: GitHubIcon,
    type: "github",
    title: "A better site. One pull request away.",
    description: "Turn visibility issues into changes your team can review.",
  },
  {
    name: "Google Search Console",
    Icon: SearchConsoleIcon,
    type: "search",
    title: "Find your next search opportunity.",
    description: "Turn queries, impressions, and rankings into a focused plan.",
  },
  {
    name: "Google Analytics",
    Icon: GoogleAnalyticsIcon,
    type: "analytics",
    title: "See what brings people to you.",
    description: "Understand your traffic, top pages, and growing channels.",
  },
];

function ToolPreview({ type }: { type: string }) {
  if (type === "github")
    return (
      <div className="bento-repo">
        <div className="bento-preview-heading">
          <GitHubIcon size={18} />
          <strong>acme / website</strong>
          <span>Private</span>
        </div>
        <div className="bento-branch">
          <GitBranch size={12} /> blitsum / improve-visibility
        </div>
        <div className="bento-diff">
          <span>src/app/layout.tsx</span>
          <code>− title: "Acme — Home"</code>
          <code className="bento-reveal">+ title: "Acme | Team workflows"</code>
          <code className="bento-reveal">+ schema: "SoftwareApplication"</code>
        </div>
        <div className="bento-pr bento-reveal">
          <GitPullRequest size={16} />
          <div>
            <strong>Improve search visibility</strong>
            <small>3 files changed · Ready for review</small>
          </div>
          <Check size={14} />
        </div>
      </div>
    );
  if (type === "analytics")
    return (
      <div>
        <div className="bento-preview-heading">
          <strong>Website overview</strong>
          <span>acme.so · 28 days</span>
        </div>
        <div className="bento-metric">
          <strong>12,846</strong>
          <span>Active users</span>
          <em>↗ 18.6%</em>
        </div>
        <div className="bento-chart" aria-label="Example website traffic trending upward">
          <div className="bento-chart-grid" />
          <div className="bento-bars">
            {[24, 38, 30, 46, 34, 52, 48, 64, 56, 74, 65, 90].map((height, index) => (
              <i
                key={index}
                style={{ height: `${height}%`, animationDelay: `${index * -0.23}s` }}
              />
            ))}
          </div>
          <div className="bento-scan" />
        </div>
        <div className="bento-channel">
          <span>Organic search</span>
          <strong>6,284</strong>
          <i style={{ width: "64%" }} />
        </div>
        <div className="bento-channel">
          <span>Referral traffic</span>
          <strong>3,102</strong>
          <i style={{ width: "39%" }} />
        </div>
      </div>
    );
  return (
    <div>
      <div className="bento-preview-heading">
        <strong>Search performance</strong>
        <span>acme.so</span>
      </div>
      <div className="bento-search-metrics">
        <div>
          <span>Total clicks</span>
          <strong>8.42k</strong>
          <small>↗ 24.8%</small>
        </div>
        <div>
          <span>Impressions</span>
          <strong>126k</strong>
          <small>↗ 32.1%</small>
        </div>
      </div>
      <div className="bento-query-table">
        <div>
          <span>Top queries</span>
          <span>Clicks</span>
          <span>Position</span>
        </div>
        {[
          ["workflow automation", "1,284", "3.2"],
          ["team productivity", "946", "5.1"],
          ["automate team tasks", "682", "4.8"],
        ].map(([query, clicks, position], index) => (
          <div
            key={query}
            className="bento-query-row"
            style={{ animationDelay: `${index * -1.4}s` }}
          >
            <span>{query}</span>
            <span>{clicks}</span>
            <span>
              {position} <em>↑</em>
            </span>
          </div>
        ))}
      </div>
      <div className="bento-opportunity bento-reveal">
        <span className="live-dot" />
        12 keyword opportunities identified
      </div>
    </div>
  );
}

export function Connectors() {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.1 },
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={root}
      id="connectors"
      className={`section container bento-integrations${paused || !inView ? " bento-paused" : ""}`}
    >
      <SectionHeading eyebrow="INTEGRATIONS" title="Your tools. Already part of the team.">
        Connect your website’s signals. Give Blitsum the context to act.
      </SectionHeading>
      <div className="integration-bento">
        {tools.map(({ name, Icon, type, title, description }) => (
          <article
            tabIndex={0}
            aria-label={`${name} integration preview. Focus or hover to pause animation.`}
            className={`integration-bento-card bento-${type}`}
            key={name}
          >
            <div className="bento-tool-name">
              <span>
                <Icon size={23} />
              </span>
              <strong>{name}</strong>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="bento-connect">
              <Icon size={16} />
              <span className="bento-connection-track">
                <i />
              </span>
              <BlitsumMark width={13} height={18} />
              <span>Connect to Blitsum</span>
              <ArrowRight size={13} />
            </div>
            <div className="bento-tool-window">
              <ToolPreview type={type} />
            </div>
            <div className="bento-card-footer">
              <span className="bento-status-dot" />{" "}
              {type === "github"
                ? "Preparing improvements"
                : type === "analytics"
                  ? "Reading website signals"
                  : "Discovering opportunities"}
            </div>
          </article>
        ))}
      </div>
      <div className="bento-controls">
        <span>Illustrative previews · Hover to pause</span>
        <button
          type="button"
          aria-label={paused ? "Play integration previews" : "Pause integration previews"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </section>
  );
}
