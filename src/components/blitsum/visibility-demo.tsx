import { useEffect, useRef, useState } from "react";
import { Check, MessageCircle, Pause, Play, Search, Sparkles, GitPullRequest } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GitHubDemo } from "./github-demo";
import { AgentDemo } from "./agent-demo";
import { AISearchDemo, GoogleDemo } from "./search-demo";
import { advanceVisibility, VISIBILITY_STAGE_DURATION } from "./visibility-timeline";

const stages = [
  { label: "Forums", Icon: MessageCircle },
  { label: "Google SEO", Icon: Search },
  { label: "AI search", Icon: Sparkles },
  { label: "GitHub", Icon: GitPullRequest },
];

export function VisibilityDemo() {
  const [timeline, setTimeline] = useState({ stage: 0, elapsed: 0 });
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.15 },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      media.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);
  const stopped = paused || reducedMotion || !inView;
  useEffect(() => {
    if (stopped) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      setTimeline((current) => advanceVisibility(current.stage, current.elapsed, delta));
    }, 100);
    return () => window.clearInterval(timer);
  }, [stopped]);
  const progress = reducedMotion ? 1 : timeline.elapsed / VISIBILITY_STAGE_DURATION;
  useEffect(() => {
    if (timeline.stage !== 0 || reducedMotion) return;
    root.current
      ?.querySelector(".agent-browser")
      ?.getAnimations({ subtree: true })
      .forEach((animation) => {
        animation.currentTime = timeline.elapsed;
      });
  }, [timeline.stage, timeline.elapsed, reducedMotion]);
  return (
    <div ref={root} className={`agent-demo visibility-demo${stopped ? " agent-demo-paused" : ""}`}>
      <div className="visibility-steps" role="tablist" aria-label="Visibility preview stages">
        {stages.map(({ label, Icon }, i) => (
          <Button
            key={label}
            variant="ghost"
            role="tab"
            aria-selected={timeline.stage === i}
            aria-controls="visibility-stage-panel"
            id={`visibility-step-${i}`}
            className={`visibility-step ${timeline.stage === i ? "step-current" : ""} ${timeline.stage > i ? "step-done" : ""}`}
            onClick={() => setTimeline({ stage: i, elapsed: 0 })}
          >
            <span className="visibility-step-heading">
              <span className="visibility-step-number">
                {timeline.stage > i ? <Check size={11} /> : `0${i + 1}`}
              </span>
              <Icon size={15} />
              {label}
            </span>
            <span className="visibility-step-track" aria-hidden="true">
              <span
                style={{
                  transform: `scaleX(${timeline.stage > i ? 1 : timeline.stage === i ? progress : 0})`,
                }}
              />
            </span>
          </Button>
        ))}
      </div>
      <div
        id="visibility-stage-panel"
        role="tabpanel"
        aria-labelledby={`visibility-step-${timeline.stage}`}
        className="visibility-stage-panel"
        key={timeline.stage}
      >
        {timeline.stage === 0 ? (
          <AgentDemo />
        ) : timeline.stage === 1 ? (
          <GoogleDemo progress={progress} />
        ) : timeline.stage === 2 ? (
          <AISearchDemo progress={progress} />
        ) : (
          <GitHubDemo progress={progress} />
        )}
      </div>
      <div className="agent-demo-footer">
        <span>Illustrative preview · example activity and data</span>
        <Button
          variant="ghost"
          size="icon"
          aria-label={paused ? "Play visibility animation" : "Pause visibility animation"}
          title={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </Button>
      </div>
    </div>
  );
}
