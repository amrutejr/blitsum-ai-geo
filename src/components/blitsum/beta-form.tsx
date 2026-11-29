import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BETA_CTA_LABEL, BETA_TOTAL_SEATS, isValidEmail } from "@/config/beta";
import { requestWaitlistCode, verifyWaitlistCode } from "@/lib/waitlist.functions";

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

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function BetaForm({ id }: { id: string }) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code" | "done">("email");
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [pending, setPending] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);

  useEffect(() => {
    if (resendSeconds === 0) return;
    const timer = window.setTimeout(() => setResendSeconds(resendSeconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  async function sendCode(event?: FormEvent) {
    event?.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      setInvalid(true);
      setMessage("Please enter a valid email address.");
      return;
    }

    setPending(true);
    setInvalid(false);
    setMessage("");
    try {
      await requestWaitlistCode({ data: { email: normalizedEmail } });
      setEmail(normalizedEmail);
      setStep("code");
      setResendSeconds(60);
      setMessage(`We sent an eight-digit code to ${normalizedEmail}.`);
    } catch (error) {
      setInvalid(true);
      setMessage(errorMessage(error));
    } finally {
      setPending(false);
    }
  }

  async function verifyCode(event: FormEvent) {
    event.preventDefault();
    if (!/^\d{8}$/.test(code)) {
      setInvalid(true);
      setMessage("Enter the eight-digit code from your email.");
      return;
    }

    setPending(true);
    setInvalid(false);
    setMessage("");
    try {
      await verifyWaitlistCode({ data: { email, code } });
      setStep("done");
      setMessage(
        "Email verified. You're on the Blitsum waitlist. We'll contact you when access is ready.",
      );
    } catch (error) {
      setInvalid(true);
      setMessage(errorMessage(error));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="beta-form-wrap">
      {step === "email" && (
        <form className={`beta-form ${invalid ? "invalid" : ""}`} noValidate onSubmit={sendCode}>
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
            onChange={(event) => {
              setEmail(event.target.value);
              setMessage("");
              setInvalid(false);
            }}
            aria-invalid={invalid}
            aria-describedby={`${id}-status`}
            required
          />
          <Button type="submit" variant="beta" disabled={pending}>
            {pending ? "SENDING" : BETA_CTA_LABEL}
            <ArrowRight size={15} />
          </Button>
        </form>
      )}

      {step === "code" && (
        <>
          <form
            className={`beta-form ${invalid ? "invalid" : ""}`}
            noValidate
            onSubmit={verifyCode}
          >
            <Mail size={17} aria-hidden="true" />
            <label className="sr-only" htmlFor={`${id}-code`}>
              Eight-digit verification code
            </label>
            <input
              id={`${id}-code`}
              className="beta-code-input"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{8}"
              maxLength={8}
              placeholder="8-digit code"
              value={code}
              onChange={(event) => {
                setCode(event.target.value.replace(/\D/g, "").slice(0, 8));
                setMessage("");
                setInvalid(false);
              }}
              aria-invalid={invalid}
              aria-describedby={`${id}-status`}
              required
            />
            <Button type="submit" variant="beta" disabled={pending}>
              {pending ? "VERIFYING" : "VERIFY CODE"}
              <ArrowRight size={15} />
            </Button>
          </form>
          <div className="beta-code-actions">
            <button type="button" onClick={() => setStep("email")} disabled={pending}>
              Change email
            </button>
            <button
              type="button"
              onClick={() => void sendCode()}
              disabled={pending || resendSeconds > 0}
            >
              {resendSeconds > 0 ? `Resend in ${resendSeconds}s` : "Send a new code"}
            </button>
          </div>
        </>
      )}

      {step === "done" && <div className="beta-success">You're on the waitlist ✓</div>}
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
