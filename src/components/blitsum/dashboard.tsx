import {
  ArrowUpRight,
  LayoutDashboard,
  Search,
  ChartNoAxesCombined,
  FileText,
  Plug,
  ChevronDown,
  Check,
  GitPullRequest,
  MessageSquare,
  Radar,
  Ellipsis,
  ArrowUp,
} from "lucide-react";
import { Logo, engines, TrendChart, WindowBar } from "./shared";
export function Dashboard() {
  return (
    <div className="dashboard-window">
      <WindowBar title="app.blitsum.com" />
      <div className="dashboard-body">
        <aside className="dashboard-sidebar">
          <Logo />
          <div className="workspace">
            <span className="workspace-icon">a</span>acme.so
            <ChevronDown size={12} />
          </div>
          <div className="dashboard-side-links">
            {[
              { Icon: LayoutDashboard, name: "Overview" },
              { Icon: Search, name: "Keywords" },
              { Icon: ChartNoAxesCombined, name: "AI rankings" },
              { Icon: FileText, name: "Content" },
              { Icon: Plug, name: "Connectors" },
            ].map(({ Icon, name }, i) => (
              <div key={name} className={i === 0 ? "side-selected" : ""}>
                <Icon size={14} />
                {name}
              </div>
            ))}
          </div>
          <div className="agent-online">
            <i className="live-dot" /> Agent is online
          </div>
        </aside>
        <div className="dashboard-main">
          <div className="dashboard-top">
            <div>
              <h3>Overview</h3>
              <span>Your visibility, in one place.</span>
            </div>
            <span className="date-chip">
              Last 30 days <ChevronDown size={11} />
            </span>
          </div>
          <div className="dashboard-stats">
            <div>
              <span>
                Visibility score <ArrowUpRight size={13} />
              </span>
              <strong>
                84<span>/ 100</span>
              </strong>
              <small>
                <ArrowUpRight size={12} /> 24.8% <em>vs. last month</em>
              </small>
            </div>
            <div>
              <span>Organic impressions</span>
              <strong>
                28.4<span>k</span>
              </strong>
              <small>
                <ArrowUpRight size={12} /> 18.6% <em>vs. last month</em>
              </small>
            </div>
            <div>
              <span>AI mentions</span>
              <strong>126</strong>
              <small>
                <ArrowUpRight size={12} /> 32.1% <em>vs. last month</em>
              </small>
            </div>
          </div>
          <div className="dashboard-chart-header">
            <span>Visibility over time</span>
            <span>
              <i />
              AI visibility <i className="chart-key-muted" />
              Search visibility
            </span>
          </div>
          <TrendChart />
          <div className="dashboard-bottom">
            <div className="dashboard-rankings">
              <div className="mini-heading">
                AI engine rankings{" "}
                <span>
                  View report <ArrowUpRight size={11} />
                </span>
              </div>
              <div className="engine-chip-grid">
                {engines.map(({ name, Icon, rank, delta }) => (
                  <div className="engine-chip" key={name}>
                    <Icon size={17} />
                    <span>
                      {name}
                      <strong>
                        #{rank}{" "}
                        <small>
                          <ArrowUp size={10} />
                          {delta}
                        </small>
                      </strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="activity-feed">
              <div className="mini-heading">
                Agent activity <Ellipsis size={14} />
              </div>
              {[
                {
                  Icon: GitPullRequest,
                  text: "Opened PR: update meta descriptions",
                  time: "2m ago",
                },
                { Icon: MessageSquare, text: "Posted a reply on r/SaaS", time: "18m ago" },
                { Icon: Radar, text: "Checked all 4 AI engines", time: "1h ago" },
              ].map(({ Icon, text, time }) => (
                <div className="activity-row" key={text}>
                  <Icon size={13} />
                  <span>
                    {text}
                    <small>{time}</small>
                  </span>
                  <Check size={11} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
