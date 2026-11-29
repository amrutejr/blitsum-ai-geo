import { Radar, Search, Code, Link2, Send, ChartNoAxesCombined } from "lucide-react";
import { SectionHeading, BetaLink } from "./shared";
export function Features() {
  return (
    <section className="section container">
      <SectionHeading eyebrow="THE WHOLE PICTURE" title="Everything visibility needs. One agent." />
      <div className="features-grid">
        {[
          {
            Icon: Radar,
            title: "Always-on monitoring",
            text: "Your search presence doesn’t clock out. Neither does Blitsum.",
            tag: "CONTINUOUS",
          },
          {
            Icon: Search,
            title: "Keyword intelligence",
            text: "Find the right keywords. Know the next opportunity.",
            tag: "SEARCH",
          },
          {
            Icon: Code,
            title: "Meta & schema, handled",
            text: "Better titles, descriptions and structured data. Shipped as PRs.",
            tag: "SEO + GEO",
          },
          {
            Icon: Link2,
            title: "Backlink analysis",
            text: "Understand who’s linking to you and where to build authority.",
            tag: "AUTHORITY",
          },
          {
            Icon: Send,
            title: "A presence beyond your site",
            text: "Relevant forum posts and newsletters, in your voice.",
            tag: "DISTRIBUTION",
          },
          {
            Icon: ChartNoAxesCombined,
            title: "AI ranking reports",
            text: "Four engines. Two checks a week. Real, measurable movement.",
            tag: "PROOF",
          },
        ].map(({ Icon, title, text, tag }) => (
          <article className="feature-card" key={title}>
            <div>
              <Icon size={23} strokeWidth={1.5} />
              <span className="mono">{tag}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <BetaLink />
    </section>
  );
}
