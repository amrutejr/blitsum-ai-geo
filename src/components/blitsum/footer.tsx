import { ArrowUpRight } from "lucide-react";
import { BetaForm } from "./beta-form";
import { Logo } from "./shared";
export function Footer() {
  return (
    <>
      <section className="final-cta">
        <div className="container">
          <span className="eyebrow">
            <i className="live-dot" />
            YOUR NEXT CHAPTER STARTS HERE
          </span>
          <h2>
            Get found. Get cited.
            <br />
            <em>Get chosen.</em>
          </h2>
          <p>50 beta seats. A head start on the way people search.</p>
          <BetaForm id="final" />
        </div>
      </section>
      <footer className="footer container">
        <div className="footer-top">
          <div>
            <a href="#" aria-label="Blitsum home">
              <Logo />
            </a>
            <p>Be the answer, everywhere.</p>
          </div>
          <div className="footer-links">
            <div>
              <span>PRODUCT</span>
              <a href="#product">Overview</a>
              <a href="#connectors">Connectors</a>
              <a href="#how-it-works">How it works</a>
            </div>
            <div>
              <span>EXPLORE</span>
              <a href="#faq">FAQ</a>
              <a href="#product">SEO & GEO</a>
            </div>
            <div>
              <span>GET STARTED</span>
              <a href="#join">
                Join beta <ArrowUpRight size={12} />
              </a>
              <a href="#faq">Beta details</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Blitsum</span>
          <span>
            Built for the way we search now.
            <i className="live-dot" />
          </span>
        </div>
      </footer>
    </>
  );
}
