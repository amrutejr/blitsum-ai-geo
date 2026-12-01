import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SectionHeading, BetaLink } from "./shared";
export const faqs = [
  [
    "What is GEO?",
    "Generative Engine Optimization helps AI search engines understand and recommend your product. While SEO helps you rank on Google, GEO helps you become an answer in ChatGPT, Claude, Gemini and Perplexity.",
  ],
  [
    "Does Blitsum change my site without approval?",
    "Blitsum proposes website changes through GitHub pull requests. You can review the changes before merging them. The exact approval settings will be confirmed during beta.",
  ],
  [
    "Which AI engines are tracked?",
    "ChatGPT, Claude, Gemini and Perplexity. Blitsum checks your product’s visibility across all four twice every week.",
  ],
  [
    "Is my data safe?",
    "Your tools connect through authorized integrations. Access permissions and the full security policy will be shared before you connect an account during the private beta.",
  ],
  [
    "What is the beta?",
    "A limited group of 50 early users who get access first and help shape Blitsum. Beta access details will be shared with invited users.",
  ],
  [
    "How do I get a seat?",
    "Enter your email, then verify it with the four-digit code we send you. Your verified email goes on the waitlist. Joining the waitlist does not reserve a beta seat. We’ll send access details when a beta seat is available.",
  ],
  [
    "What happens when the 50 seats are full?",
    "Verified signups stay on the waitlist for a future batch. You’ll receive an email when access becomes available.",
  ],
  [
    "What will it cost after beta?",
    "Pricing is still being finalized. Founding-member pricing details will be shared before any commitment is required.",
  ],
];
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section container faq-section">
      <div>
        <SectionHeading eyebrow="A FEW GOOD QUESTIONS" title="Good to know." />
        <p className="faq-aside">A little clarity before you join.</p>
        <BetaLink />
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer], i) => (
          <div className={`faq-item ${open === i ? "faq-expanded" : ""}`} key={question}>
            <h3>
              <Button
                variant="faq"
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {question}
                {open === i ? <Minus size={17} /> : <Plus size={17} />}
              </Button>
            </h3>
            <div id={`faq-answer-${i}`} className="faq-answer" hidden={open !== i}>
              <p>{answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
