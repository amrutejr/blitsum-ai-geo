import { ArrowUp, MessageCircle, Check, Calendar, MoreHorizontal } from "lucide-react";
import { SectionHeading, BetaLink } from "./shared";
import { RedditIcon, GmailIcon } from "./brand-icons";
export function Distribution() {
  return (
    <section className="section container">
      <SectionHeading eyebrow="BEYOND YOUR WEBSITE" title="Show up where your audience already is.">
        Great products don’t grow in silence. Blitsum joins the conversation.
      </SectionHeading>
      <div className="two-grid distribution-grid">
        <article className="distribution-card">
          <div className="distribution-title">
            <RedditIcon size={22} />
            <h3>Helpful replies. Real conversations.</h3>
          </div>
          <p>Finds relevant threads and contributes useful answers. Not noise. Not spam.</p>
          <div className="forum-mock">
            <div className="forum-top">
              <span className="forum-avatar">
                <RedditIcon size={20} />
              </span>
              <span>
                r/SaaS <small>· 3h ago</small>
              </span>
              <MoreHorizontal size={15} />
            </div>
            <h4>How are you automating your team’s busywork?</h4>
            <p>
              We’re spending more time updating spreadsheets than actually shipping. Any
              recommendations?
            </p>
            <div className="forum-reply">
              <span className="reply-author">
                acme_team <span>· 1h ago</span>
              </span>
              <p>
                We had the same problem. The biggest shift was connecting our tools so updates
                happen in one place. Happy to share what worked for us.
              </p>
              <span className="forum-votes">
                <ArrowUp size={13} />
                24
                <MessageCircle size={12} />
                Reply
              </span>
            </div>
            <div className="posted-label">
              <Check size={12} />
              Posted by Blitsum on your behalf
            </div>
          </div>
        </article>
        <article className="distribution-card">
          <div className="distribution-title">
            <GmailIcon size={22} />
            <h3>Your voice. A consistent presence.</h3>
          </div>
          <p>Turns your latest updates into newsletters your audience actually wants to open.</p>
          <div className="newsletter-mock">
            <span className="newsletter-eyebrow">THE ACME WEEKLY</span>
            <h4>A good week to build something.</h4>
            <p>Issue 024 · Your weekly dose of progress.</p>
            <div className="newsletter-item">
              <span>01</span>
              <div>
                <strong>What we shipped</strong>
                <p>Small improvements. A noticeably better workflow.</p>
              </div>
            </div>
            <div className="newsletter-item">
              <span>02</span>
              <div>
                <strong>One idea worth your time</strong>
                <p>Why the best automation is the kind you don’t notice.</p>
              </div>
            </div>
            <div className="newsletter-schedule">
              <Calendar size={13} />
              Tuesday, 9:00 AM<span className="status-chip">Ready to send</span>
            </div>
          </div>
        </article>
      </div>
      <p className="section-note">
        You set the tone, topics and guardrails. Blitsum handles the work.
      </p>
      <BetaLink />
    </section>
  );
}
