import { Plug, ScanLine, GitPullRequest, TrendingUp } from "lucide-react";
import { SectionHeading, BetaLink } from "./shared";
export function HowItWorks() {
  return (
    <section id="how-it-works" className="section container">
      <SectionHeading
        eyebrow="A LITTLE SETUP. A LOT OF MOMENTUM."
        title="From connected to discovered."
      >
        Four steps. Then your visibility starts working for you.
      </SectionHeading>
      <div className="steps">
        {[
          {
            Icon: Plug,
            title: "Connect your tools",
            text: "Link Search Console, Analytics, GitHub and Gmail. Everything starts with your existing stack.",
          },
          {
            Icon: ScanLine,
            title: "Get the full picture",
            text: "Blitsum audits your site, keywords and AI presence. It finds what’s holding you back.",
          },
          {
            Icon: GitPullRequest,
            title: "Let your agent get to work",
            text: "Review site improvements, helpful posts and newsletters. Less busywork on your side.",
          },
          {
            Icon: TrendingUp,
            title: "Watch your visibility grow",
            text: "Track your search rankings and AI recommendations. Twice a week. In black and white.",
          },
        ].map(({ Icon, title, text }, i) => (
          <div className="step" key={title}>
            <div className="step-line">
              <span>
                <Icon size={19} />
              </span>
            </div>
            <span className="mono step-number">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <BetaLink />
    </section>
  );
}
