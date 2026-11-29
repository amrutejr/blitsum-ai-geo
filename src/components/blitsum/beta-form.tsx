import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BETA_CTA_LABEL, BETA_TOTAL_SEATS, isValidEmail } from "@/config/beta";
export function SeatMeter() {
  return (
    <div className="seat-meter">
      <div className="seat-label">
        <span>
          <i className="live-dot" />
          Private beta
        </span>
        <span>{BETA_TOTAL_SEATS} seats total</span>
      </div>
      <div className="seat-ticks" aria-hidden="true">
        {Array.from({ length: BETA_TOTAL_SEATS }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <p>Early access. Founding-member pricing for beta users.</p>
    </div>
  );
}
export function BetaForm({ id }: { id: string }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState(false);
  return (
    <div className="beta-form-wrap">
      <form
        className={`beta-form ${invalid ? "invalid" : ""}`}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const valid = isValidEmail(email);
          setInvalid(!valid);
          setMessage(
            valid
              ? "Signups aren’t open on this preview yet. No email has been saved."
              : "Please enter a valid email address.",
          );
        }}
      >
        <Mail size={17} aria-hidden="true" />
        <label className="sr-only" htmlFor={`${id}-email`}>
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMessage("");
            setInvalid(false);
          }}
          aria-invalid={invalid}
          aria-describedby={`${id}-status`}
          required
        />
        <Button type="submit" variant="beta">
          {BETA_CTA_LABEL}
          <ArrowRight size={15} />
        </Button>
      </form>
      <p
        id={`${id}-status`}
        className={`form-status ${invalid ? "form-error" : ""}`}
        aria-live="polite"
      >
        {message}
      </p>
      <SeatMeter />
      <p className="privacy-note">No spam. We’ll email you when your seat is ready.</p>
    </div>
  );
}
