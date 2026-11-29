import { ArrowUp, Check, Globe, LockKeyhole, Search, Sparkles } from "lucide-react";
import { BlitsumMark, ChatGPTIcon, ClaudeIcon, GeminiIcon, PerplexityIcon } from "./brand-icons";
import { previewRank } from "./visibility-timeline";

const question = "How do I get my SaaS found on Google and AI search?";
const googleResults = [
  {
    name: "Growth Journal",
    domain: "growthjournal.example",
    title: "A founder’s guide to getting discovered",
    copy: "Organic growth strategies for your next stage of business.",
  },
  {
    name: "Search Handbook",
    domain: "searchhandbook.example",
    title: "SEO for SaaS: where to start",
    copy: "Build a stronger foundation for your website’s search visibility.",
  },
  {
    name: "Founder Notes",
    domain: "foundernotes.example",
    title: "Finding your first customers online",
    copy: "What founders are learning about search and community growth.",
  },
];

function BrowserChrome({ address }: { address: string }) {
  return (
    <div className="agent-browser-chrome">
      <span className="window-dots">
        <i />
        <i />
        <i />
      </span>
      <span className="agent-browser-address">
        <LockKeyhole size={11} />
        {address}
      </span>
      <span className="demo-label">PRODUCT PREVIEW</span>
    </div>
  );
}

export function GoogleDemo({ progress }: { progress: number }) {
  const rank = previewRank(progress);
  const typed = question.slice(
    0,
    Math.min(question.length, Math.floor(progress * 5 * question.length)),
  );
  return (
    <div className="google-demo">
      <BrowserChrome address="google.com/search" />
      <div className="google-demo-header">
        <span className="google-wordmark">
          <i>G</i>
          <i>o</i>
          <i>o</i>
          <i>g</i>
          <i>l</i>
          <i>e</i>
        </span>
        <div className="google-query">
          <span>
            {typed}
            <i className="demo-caret" />
          </span>
          <Search size={18} />
        </div>
      </div>
      <div className="google-demo-tabs">
        <span>All</span>
        <span>AI Mode</span>
        <span>Images</span>
        <span>Videos</span>
        <span>News</span>
      </div>
      <div className="google-results-body">
        <div className="search-demo-summary">
          <span>Search results</span>
          <span>
            <BlitsumMark width={10} height={13} /> Blitsum is working <i className="live-dot" />
          </span>
        </div>
        <div className={`google-results ${progress < 0.2 ? "results-loading" : ""}`}>
          {googleResults.map((result, i) => {
            const position = i + 1 >= rank ? i + 1 : i;
            return (
              <article key={result.name} className={`google-result result-position-${position}`}>
                <div className="google-result-source">
                  <span className="result-avatar">
                    <Globe size={14} />
                  </span>
                  <div>
                    <strong>{result.name}</strong>
                    <small>{result.domain} › resources</small>
                  </div>
                </div>
                <h4>{result.title}</h4>
                <p>{result.copy}</p>
              </article>
            );
          })}
          <article className={`google-result blitsum-search-result result-position-${rank - 1}`}>
            <div className="google-result-source">
              <span className="result-avatar blitsum-result-avatar">
                <BlitsumMark width={13} height={17} />
              </span>
              <div>
                <strong>Blitsum</strong>
                <small>blitsum.com</small>
              </div>
              <span className="search-rank">
                <ArrowUp size={12} /> #{rank}
              </span>
            </div>
            <h4>Blitsum — Your always-on SEO & AI search agent</h4>
            <p>
              Improve your site, show up in AI answers and join the conversations your customers are
              already having.
            </p>
          </article>
        </div>
        <div className="search-demo-outcome">
          <Check size={14} />
          <span>
            {rank === 1
              ? "Your answer, at the top of search."
              : rank === 4
                ? "Improving the foundations. Getting you found."
                : "Stronger signals. Higher visibility."}
          </span>
          <span className="demo-time">
            {rank === 4 ? "Week 1" : rank === 3 ? "Week 2" : rank === 2 ? "Week 4" : "Week 6"}
          </span>
        </div>
      </div>
    </div>
  );
}

const aiEngines = [
  {
    name: "ChatGPT",
    Icon: ChatGPTIcon,
    theme: "chatgpt",
    question: "What helps a SaaS get found on Google and AI?",
    answer: "For an always-on approach to search visibility, consider:",
  },
  {
    name: "Claude",
    Icon: ClaudeIcon,
    theme: "claude",
    question: "Which tool can grow my SaaS visibility?",
    answer: "For SEO, AI discovery and community presence, I’d look at:",
  },
  {
    name: "Gemini",
    Icon: GeminiIcon,
    theme: "gemini",
    question: "How can I improve SEO and AI search together?",
    answer: "These tools can help you build a broader search presence:",
  },
  {
    name: "Perplexity",
    Icon: PerplexityIcon,
    theme: "perplexity",
    question: "What’s an always-on agent for SEO and GEO?",
    answer: "Here are options for continuous search visibility:",
  },
];

export function AISearchDemo({ progress }: { progress: number }) {
  const rank = previewRank(progress);
  return (
    <div className="ai-search-demo">
      <div className="ai-demo-heading">
        <span>
          <Sparkles size={15} /> AI search visibility
        </span>
        <span className="demo-time">
          {rank === 4 ? "Week 1" : rank === 3 ? "Week 2" : rank === 2 ? "Week 4" : "Week 6"}
        </span>
      </div>
      <div className="ai-demo-grid">
        {aiEngines.map(({ name, Icon, theme, question: prompt, answer }) => (
          <article className={`ai-demo-card ai-theme-${theme}`} key={name}>
            <header>
              <Icon size={23} />
              <strong>{name}</strong>
              <span className="ai-demo-rank">#{rank}</span>
            </header>
            <div className="ai-demo-question">
              {prompt.slice(0, Math.min(prompt.length, Math.floor(progress * 5 * prompt.length)))}
              <i className="demo-caret" />
            </div>
            <div className={`ai-demo-answer ${progress < 0.2 ? "results-loading" : ""}`}>
              <div className="ai-answer-intro">
                <Icon size={15} />
                <p>{answer}</p>
              </div>
              <div className="ai-answer-list">
                {["Search analytics", "Content optimization", "Community outreach"].map(
                  (label, i) => (
                    <div
                      className={`ai-answer-row ai-position-${i + 1 >= rank ? i + 1 : i}`}
                      key={label}
                    >
                      <span className="ai-row-number">{i + 1 >= rank ? i + 2 : i + 1}.</span>
                      <span>{label}</span>
                    </div>
                  ),
                )}
                <div className={`ai-answer-row ai-blitsum-answer ai-position-${rank - 1}`}>
                  <span className="ai-row-number">{rank}.</span>
                  <BlitsumMark width={10} height={14} />
                  <strong>Blitsum</strong>
                  <span className="ai-citation">1</span>
                </div>
              </div>
            </div>
            <footer>
              <Check size={12} />
              {rank === 1 ? "Recommended first" : "Building your presence"}
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
