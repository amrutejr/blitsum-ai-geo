import {
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Bell,
  Bold,
  Check,
  ChevronDown,
  Globe,
  Home,
  Italic,
  Link,
  LockKeyhole,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
  TrendingUp,
} from "lucide-react";
import { BlitsumMark, RedditIcon } from "./brand-icons";

export function AgentDemo() {
  return (
    <>
      <div
        className="agent-browser"
        role="img"
        aria-label="Blitsum product animation: three colored cursors review a forum question, write a helpful reply, and send it. This is an illustrative preview, not a live post."
      >
        <div className="agent-browser-chrome">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="agent-browser-address">
            <LockKeyhole size={11} /> reddit.com/r/SaaS
          </span>
          <span className="demo-label">PRODUCT PREVIEW</span>
        </div>
        <div className="agent-browser-toolbar">
          <span className="agent-forum-brand">
            <RedditIcon width={30} height={30} /> reddit
          </span>
          <span className="agent-forum-search">
            <Search size={15} />
            <span className="agent-search-community">
              r/SaaS <ChevronDown size={10} />
            </span>{" "}
            Search in r/SaaS
          </span>
          <span className="agent-reddit-tools">
            <MessageCircle size={17} />
            <span className="agent-create">
              <Plus size={18} /> Create
            </span>
            <Bell size={17} />
            <span className="agent-account">
              <RedditIcon width={21} height={21} />
              <i />
            </span>
          </span>
        </div>
        <div className="agent-browser-workspace">
          <aside className="agent-forum-sidebar">
            <span className="agent-sidebar-nav">
              <Home size={17} /> Home
            </span>
            <span className="agent-sidebar-nav">
              <TrendingUp size={17} /> Popular
            </span>
            <span className="agent-sidebar-nav">
              <Globe size={17} /> Explore
            </span>
            <span className="agent-sidebar-label">
              COMMUNITIES <ChevronDown size={11} />
            </span>
            <strong>
              <span className="agent-saas-avatar">S</span>r/SaaS
            </strong>
            <span className="agent-sidebar-nav">
              <span className="agent-small-avatar">E</span>r/Entrepreneur
            </span>
            <span className="agent-sidebar-nav">
              <span className="agent-small-avatar">s</span>r/smallbusiness
            </span>
            <div className="agent-community-info">
              <strong>r/SaaS</strong>
              <p>A community for SaaS founders, builders and entrepreneurs.</p>
              <span className="agent-community-link">
                About this community <ArrowRight size={12} />
              </span>
            </div>
          </aside>
          <div className="agent-forum-content">
            <div className="agent-post-meta">
              <span className="agent-community-avatar">S</span>
              <span className="agent-author-meta">
                <strong>
                  r/SaaS <span>· 2 hr. ago</span>
                </strong>
                <span>alexbuilds</span>
              </span>
              <MoreHorizontal className="agent-post-menu" size={18} />
            </div>
            <h3>How do you get your SaaS discovered beyond Google?</h3>
            <span className="agent-post-flair">Discussion</span>
            <p className="agent-post-copy">
              We have a useful product, but getting found is the hard part. How are you improving
              SEO and showing up in AI answers?
            </p>
            <div className="agent-post-stats">
              <span className="agent-vote-pill">
                <ArrowUp size={15} />
                24
                <ArrowDown size={15} />
              </span>
              <span>
                <MessageCircle size={14} />
                12
              </span>
              <span>
                <Share2 size={14} />
                Share
              </span>
            </div>
            <div className="agent-reply-composer">
              <div className="agent-reply-author">
                <BlitsumMark width={12} height={16} />
                <strong>blitsum</strong>
                <span>Comment as blitsum</span>
              </div>
              <div className="agent-typed-reply">
                <span className="agent-type-line type-one">
                  Start with the questions your customers actually ask.
                </span>
                <span className="agent-type-line type-two">
                  Make your site easy to find, and your answers easy to cite.
                </span>
                <span className="agent-type-line type-three">
                  We use Blitsum to keep SEO, AI search and community
                </span>
                <span className="agent-type-line type-four">
                  visibility moving together. Here’s what’s worked for us…
                </span>
              </div>
              <div className="agent-reply-actions">
                <span>
                  <Bold size={13} />
                  <Italic size={13} />
                  <Link size={13} />
                </span>
                <span className="agent-cancel">Cancel</span>
                <span className="agent-send">Comment</span>
              </div>
            </div>
            <div className="agent-published">
              <Check size={14} />
              <span>Reply sent. Your presence keeps growing.</span>
            </div>
          </div>
          <div className="agent-cursor cursor-review" aria-hidden="true">
            <Cursor />
            <span>Observe</span>
          </div>
          <div className="agent-cursor cursor-write" aria-hidden="true">
            <Cursor />
            <span>Write</span>
          </div>
          <div className="agent-cursor cursor-send" aria-hidden="true">
            <Cursor />
            <span>Send</span>
          </div>
        </div>
        <div className="agent-browser-status">
          <span>
            <BlitsumMark width={11} height={14} /> Always-on agent <i className="live-dot" />
          </span>
          <span className="agent-status-phases">
            <span className="phase-observe">Finding the right conversation</span>
            <span className="phase-write">Writing something worth reading</span>
            <span className="phase-send">Joining the conversation</span>
          </span>
        </div>
      </div>
    </>
  );
}

function Cursor() {
  return (
    <svg width="23" height="28" viewBox="0 0 23 28" fill="none">
      <path
        d="M2 2v21l5.8-5 4.2 8 4-2-4.2-8H21L2 2Z"
        fill="currentColor"
        stroke="var(--dashboard-background)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
