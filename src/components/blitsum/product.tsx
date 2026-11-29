import { SectionHeading } from "./shared";
import { VisibilityDemo } from "./visibility-demo";
export function Product() {
  return (
    <section id="product" className="section container" aria-label="What is Blitsum?">
      <SectionHeading eyebrow="WHAT IS BLITSUM?" title="Your visibility. Always in motion.">
        An always-on agent for SEO, GEO and your entire internet presence.
        <br />
        It improves your site, joins relevant conversations and helps you become the answer.
      </SectionHeading>
      <VisibilityDemo />
    </section>
  );
}
