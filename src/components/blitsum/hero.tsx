import { useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { BetaForm } from "./beta-form";
import { Dashboard } from "./dashboard";
import { EngineCarousel } from "./engine-carousel";
const agents = [
  { name: "Scout", role: "Finding search opportunities", tone: "mint", position: "scout" },
  { name: "Atlas", role: "Mapping your site", tone: "blue", position: "atlas" },
  { name: "Nova", role: "Crafting answer-ready content", tone: "violet", position: "nova" },
  { name: "Echo", role: "Building your presence", tone: "amber", position: "echo" },
  { name: "Pulse", role: "Tracking visibility signals", tone: "rose", position: "pulse" },
];

export function Hero() {
  const [motionPaused, setMotionPaused] = useState(false);
  return (
    <>
      <section
        className={`hero${motionPaused ? " hero-motion-paused" : ""}`}
        aria-labelledby="hero-title"
      >
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="beta-badge">
            <i className="live-dot" />
            Private beta<span>·</span>50 seats
            <ArrowUpRight size={12} />
          </div>
          <h1 id="hero-title">
            Be the answer
            <br />
            everywhere people <em>search.</em>
          </h1>
          <p className="hero-subhead">
            Your always-on agent for Google and AI search.
            <br className="desktop-break" /> It fixes your site, grows your presence, and proves the
            progress.
          </p>
          <div id="join">
            <BetaForm id="hero" />
          </div>
          <div className="hero-parody-badge" aria-label="Not Backed by Y Combinator yet">
            <span className="hero-parody-mark" aria-hidden="true">
              Y
            </span>
            <span>
              Not Backed by Y Combinator <em>(yet)</em>
            </span>
          </div>
          <div className="hero-agent-field" aria-label="Illustrative agent activity">
            <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
            <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
            {agents.map((agent) => (
              <div
                className={`hero-agent hero-agent-${agent.position} agent-tone-${agent.tone}`}
                key={agent.name}
              >
                <svg
                  className="hero-agent-pointer"
                  viewBox="0 0 40 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M6 4.5 34 14.8c1.4.5 1.5 2.4.1 3l-12 4.6-4.7 12c-.5 1.4-2.5 1.3-3-.1L4.2 6.4C3.8 5.2 4.8 4.1 6 4.5Z" />
                </svg>
                <div className="hero-agent-label">
                  <span className="hero-agent-name">
                    {agent.name}
                    <span className="hero-agent-dots" aria-hidden="true">
                      •••
                    </span>
                  </span>
                  <span className="hero-agent-task">{agent.role}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="hero-agent-controls">
            <span>
              <i /> Agent activity preview
            </span>
            <button
              type="button"
              onClick={() => setMotionPaused(!motionPaused)}
              aria-label={motionPaused ? "Play agent animation" : "Pause agent animation"}
              aria-pressed={motionPaused}
            >
              {motionPaused ? <Play size={11} /> : <Pause size={11} />}
            </button>
          </div>
          <div className="hero-caption">
            <span className="caption-line" />
            LESS BUSYWORK. MORE VISIBILITY.
            <span className="caption-line" />
          </div>
        </div>
        <div className="hero-dashboard">
          <Dashboard />
        </div>
      </section>
      <EngineCarousel />
    </>
  );
}
