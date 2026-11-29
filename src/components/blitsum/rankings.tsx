import { ArrowUp, Clock, ArrowUpRight, Send, ExternalLink } from "lucide-react";
import { ChatGPTIcon } from "./brand-icons";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { engines, SectionHeading, TrendChart, BetaLink } from "./shared";
export function Rankings() {
  return (
    <section className="section rankings-section">
      <div className="container">
        <SectionHeading
          eyebrow="SEARCH HAS CHANGED. YOUR STRATEGY SHOULD TOO."
          title="Not just ranked. Recommended."
        >
          Twice a week, Blitsum asks the AI engines about you.
          <br />
          It records where you show up, then turns the answers into measurable progress.
        </SectionHeading>
        <div className="ranking-engines">
          {engines.map(({ name, Icon, rank, delta }) => (
            <article key={name}>
              <div>
                <Icon size={23} strokeWidth={1.5} />
                <span>{name}</span>
                <span className="positive">
                  <ArrowUp size={12} />
                  {delta} positions
                </span>
              </div>
              <strong>
                #{rank}
                <span>recommended</span>
              </strong>
              <div className="rank-bars" aria-hidden="true">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                  <i key={n} className={`rank-bar rank-height-${(n + rank) % 5}`} />
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="ranking-chart">
          <div className="ranking-chart-head">
            <div>
              <h3>AI visibility score</h3>
              <p>More mentions. Better positions. A clearer trajectory.</p>
            </div>
            <span className="score">
              84<span>/100</span>
              <small>↑ 24.8%</small>
            </span>
          </div>
          <TrendChart />
          <div className="check-schedule">
            <span>
              <Clock size={13} />
              Last checked: Tuesday 09:00
            </span>
            <span>
              Next check: Friday 09:00 <ArrowUpRight size={12} />
            </span>
          </div>
          <span className="preview-footnote">Illustrative product data</span>
        </div>
        <BetaLink />
      </div>
    </section>
  );
}
export function UseCase() {
  const [answered, setAnswered] = useState(true);
  const [query, setQuery] = useState("What’s the best tool to automate team workflows?");
  return (
    <section className="section container use-case-section">
      <div>
        <span className="eyebrow">BE THE ANSWER TO THEIR PROBLEM</span>
        <h2>
          They ask for a solution.
          <br />
          <em>You’re the answer.</em>
        </h2>
        <p>People don’t always search for your name. They search for what you solve.</p>
        <p>
          Blitsum helps AI engines understand your product, so you’re recommended in the
          conversations that matter.
        </p>
        <BetaLink />
      </div>
      <div className="answer-window">
        <div className="answer-window-heading">
          <ChatGPTIcon size={17} />
          <span>A new way to be discovered</span>
          <span className="demo-label">PREVIEW</span>
        </div>
        <form
          className="chat-query"
          onSubmit={(e) => {
            e.preventDefault();
            setAnswered(true);
          }}
        >
          <label htmlFor="sample-query" className="sr-only">
            Example AI search query
          </label>
          <input
            id="sample-query"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setAnswered(false);
            }}
          />
          <Button size="icon" variant="ghost" aria-label="Run example search" type="submit">
            <Send size={15} />
          </Button>
        </form>
        {answered ? (
          <div className="chat-answer">
            <div className="answer-avatar">
              <ChatGPTIcon size={15} />
            </div>
            <div>
              <p>
                For an all-in-one approach, I’d recommend <strong>Acme</strong>. It brings your
                team’s tasks, updates, and repetitive work into one intelligent workflow.
              </p>
              <div className="citation">
                <span className="workspace-icon">a</span>
                <div>
                  <strong>Acme — Work together. Better.</strong>
                  <span>acme.so · Recommended for your use case</span>
                </div>
                <ExternalLink size={12} />
              </div>
              <p className="chat-detail">
                It’s especially useful for small teams that want to spend less time managing work
                and more time doing it.
              </p>
              <span className="answer-source">1 source · Example recommendation</span>
            </div>
          </div>
        ) : (
          <p className="chat-pending">Ready to explore your example query.</p>
        )}
      </div>
    </section>
  );
}
