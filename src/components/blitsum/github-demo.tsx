import { Check, GitBranch, GitPullRequest, LockKeyhole } from "lucide-react";
import { BlitsumMark, GitHubIcon } from "./brand-icons";

const changes = [
  {
    file: "src/app/layout.tsx",
    before: 'title: "Acme — Home"',
    after: 'title: "Acme | Team workflow automation"',
  },
  {
    file: "src/app/page.tsx",
    before: "<h1>Welcome to Acme</h1>",
    after: "<h1>Bring your team’s work together</h1>",
  },
  {
    file: "src/app/schema.ts",
    before: "// Structured data missing",
    after: 'type: "SoftwareApplication", name: "Acme"',
  },
];

export function GitHubDemo({ progress }: { progress: number }) {
  const connected = progress >= 0.28;
  const inspecting = progress >= 0.42;
  const changed = progress >= 0.59;
  const ready = progress >= 0.83;
  const phase = ready ? 3 : changed ? 2 : connected ? 1 : 0;
  return (
    <div
      className={`github-demo github-phase-${phase}`}
      role="img"
      aria-label="Illustrative animation of connecting GitHub to Blitsum, attaching the acme/website repository, and agents preparing a pull request with site improvements."
    >
      <div className="github-chrome">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>
          <LockKeyhole size={11} /> app.blitsum.com / integrations
        </span>
        <small>PRODUCT PREVIEW</small>
      </div>
      <div className="github-dashboard">
        <aside className="github-sidebar">
          <div>
            <BlitsumMark width={20} height={27} />
            <strong>blitsum.</strong>
          </div>
          <span>Overview</span>
          <span className="github-sidebar-active">Integrations</span>
          <span>Agent activity</span>
          <span>Pull requests</span>
          <div className="github-sidebar-status">
            <i className="live-dot" />
            Agents ready
          </div>
        </aside>
        <div className="github-main">
          <div className="github-heading">
            <div>
              <span className="github-eyebrow">YOUR CONNECTED WORKSPACE</span>
              <h3>Repository improvements</h3>
            </div>
            <span className="github-demo-chip">
              {ready ? "Ready for review" : connected ? "Agents working" : "Connect your tools"}
            </span>
          </div>
          <div className="github-repo-card">
            <div className="github-repo-icon">
              <GitHubIcon size={29} />
            </div>
            <div>
              <strong>{connected ? "acme / website" : "Connect your GitHub account"}</strong>
              <span>
                {connected
                  ? "main · Repository attached to Blitsum"
                  : "Give your agents a repository to work on"}
              </span>
            </div>
            <span className={`github-connect-button${connected ? " is-connected" : ""}`}>
              {connected ? (
                <>
                  <Check size={12} /> Connected
                </>
              ) : progress >= 0.15 ? (
                "Connecting…"
              ) : (
                "Connect GitHub"
              )}
            </span>
          </div>
          <div className="github-work-header">
            <span>
              <GitBranch size={14} /> blitsum / improve-visibility
            </span>
            <span>
              {ready
                ? "3 files changed"
                : inspecting
                  ? "Reviewing site structure…"
                  : "Waiting for repository"}
            </span>
          </div>
          <div className="github-files">
            {changes.map((change, index) => {
              const applied = progress >= 0.52 + index * 0.1;
              return (
                <div
                  className={`github-file${applied ? " github-file-updated" : ""}`}
                  key={change.file}
                >
                  <div>
                    <span>{change.file}</span>
                    <small>{applied ? "+1 −1" : inspecting ? "Inspecting" : "Pending"}</small>
                  </div>
                  <code className="github-old-line">− {change.before}</code>
                  <code className="github-new-line">
                    {applied ? `+ ${change.after}` : "Agent is preparing an improvement…"}
                  </code>
                </div>
              );
            })}
          </div>
          <div className="github-pr-result">
            <GitPullRequest size={18} />
            <div>
              <strong>
                {ready ? "Improve search visibility #42" : "Preparing your site improvements"}
              </strong>
              <span>
                {ready
                  ? "Pull request opened · Your review comes next"
                  : "Agents inspect, edit, and prepare a reviewable change"}
              </span>
            </div>
            {ready && <Check size={17} />}
          </div>
        </div>
        {[
          {
            name: "Atlas",
            task: connected ? "Inspecting repository" : "Connecting GitHub",
            tone: "blue",
            x: connected ? 40 : 79,
            y: connected ? 42 : 24,
          },
          {
            name: "Nova",
            task: changed ? "Improving page content" : "Reviewing page titles",
            tone: "violet",
            x: changed ? 56 : 44,
            y: changed ? 64 : 46,
          },
          {
            name: "Scout",
            task: ready ? "Opening pull request" : "Adding structured data",
            tone: "mint",
            x: ready ? 78 : 73,
            y: ready ? 86 : 72,
          },
        ].map((agent, index) => (
          <div
            key={agent.name}
            className={`github-agent agent-tone-${agent.tone}${!connected && index > 0 ? " github-agent-waiting" : ""}`}
            style={{ left: `${agent.x}%`, top: `${agent.y}%` }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 40 40">
              <path d="M6 4.5 34 14.8c1.4.5 1.5 2.4.1 3l-12 4.6-4.7 12c-.5 1.4-2.5 1.3-3-.1L4.2 6.4C3.8 5.2 4.8 4.1 6 4.5Z" />
            </svg>
            <span>
              <strong>{agent.name}</strong>
              <small>{agent.task}</small>
            </span>
          </div>
        ))}
      </div>
      <div className="github-demo-status">
        <span>
          <i className="live-dot" />
          {ready
            ? "Changes prepared for your approval"
            : connected
              ? "Repository connected · Agents at work"
              : "Connecting your workspace"}
        </span>
        <span>Example repository</span>
      </div>
    </div>
  );
}
