import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo, joinBeta } from "./shared";
export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <nav className="nav-inner" aria-label="Main navigation">
        <a href="#" aria-label="Blitsum home">
          <Logo />
        </a>
        <div className={`nav-links ${open ? "nav-open" : ""}`}>
          {[
            ["Product", "product"],
            ["Connectors", "connectors"],
            ["How it works", "how-it-works"],
            ["FAQ", "faq"],
          ].map(([label, target]) => (
            <a key={target} href={`#${target}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <span className="nav-seat">
            <i className="live-dot" />
            50 seats
          </span>
          <Button variant="beta" onClick={joinBeta}>
            Join beta
            <ArrowRight />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>
    </header>
  );
}
