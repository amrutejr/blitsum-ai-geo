import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Nav } from "@/components/blitsum/nav";
import { Hero } from "@/components/blitsum/hero";
import { Product } from "@/components/blitsum/product";
import { Connectors } from "@/components/blitsum/connectors";
import { Rankings, UseCase } from "@/components/blitsum/rankings";
import { Distribution } from "@/components/blitsum/distribution";
import { HowItWorks } from "@/components/blitsum/how-it-works";
import { Features } from "@/components/blitsum/features";
import { FAQ, faqs } from "@/components/blitsum/faq";
import { Footer } from "@/components/blitsum/footer";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blitsum — Be the answer everywhere people search" },
      {
        name: "description",
        content:
          "Your always-on AI agent for SEO and AI search visibility. Connect your tools, improve your website, and track rankings across ChatGPT, Claude, Gemini and Perplexity.",
      },
      { property: "og:title", content: "Blitsum — Be the answer everywhere people search" },
      {
        property: "og:description",
        content:
          "Less busywork. More visibility. Meet your always-on agent for Google and AI search. Private beta: 50 seats.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Blitsum",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: "An always-on agent for SEO, GEO and internet visibility.",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }),
      },
    ],
  }),
  component: Index,
});
function Index() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".section").forEach((el) => {
      el.classList.add("reveal-section");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Product />
        <Connectors />
        <Rankings />
        <UseCase />
        <Distribution />
        <HowItWorks />
        <Features />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
