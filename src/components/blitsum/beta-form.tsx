import { useEffect, useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ArrowRight, Check, Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import {
  BETA_CTA_LABEL,
  BETA_TOTAL_SEATS,
  WAITLIST_CODE_LENGTH,
  isValidEmail,
} from "@/config/beta";
import {
  getVerifiedWaitlistCount,
  requestWaitlistCode,
  verifyWaitlistCode,
} from "@/lib/waitlist.functions";

const waitlistCountKey = ["verified-waitlist-count"];

export function SeatMeter() {
  const { data, isError } = useQuery({
    queryKey: waitlistCountKey,
    queryFn: getVerifiedWaitlistCount,
    staleTime: 15_000,
    refetchInterval: 30_000,
  });
  const count = data?.count;
  const filled = Math.min(count ?? 0, BETA_TOTAL_SEATS);

  return (
    <div className="seat-meter">
      <div className="seat-label">
        <span>
          <i className="live-dot" />
          Verified waitlist signups
        </span>
        <span>
          {count === undefined
            ? isError
              ? "Count unavailable"
              : "Checking…"
            : `${count} / ${BETA_TOTAL_SEATS}`}
        </span>
      </div>
      <div
        className="seat-ticks"
        role="progressbar"
        aria-label="Verified waitlist signups toward 50 beta seats"
        aria-valuemin={0}
        aria-valuemax={BETA_TOTAL_SEATS}
        aria-valuenow={count === undefined ? undefined : filled}
        aria-valuetext={count === undefined ? "Count unavailable" : `${count} verified signups`}
      >
        {Array.from({ length: BETA_TOTAL_SEATS }, (_, index) => (
          <i className={index < filled ? "is-filled" : ""} key={index} />
        ))}
      </div>
    </div>
  );
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function BetaForm({ id }: { id: string }) {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code" | "done">("email");
  const [modalOpen, setModalOpen] = useState(false);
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
      setCode("");
      setModalOpen(true);
      setResendSeconds(60);
      setMessage("");
    } catch (error) {
      setInvalid(true);
      setMessage(errorMessage(error));
    } finally {
      setPending(false);
    }
  }

  async function verifyCode(value: string) {
    if (pending) return;
    if (!/^\d{4}$/.test(value)) {
      setInvalid(true);
      setMessage("Enter the four-digit code from your email.");
      return;
    }

    setPending(true);
    setInvalid(false);
    setMessage("");
    try {
      await verifyWaitlistCode({ data: { email, code: value } });
      void queryClient.invalidateQueries({ queryKey: waitlistCountKey });
      setStep("done");
      setMessage("");
    } catch (error) {
      setInvalid(true);
      setMessage(errorMessage(error));
    } finally {
      setPending(false);
    }
  }

  function changeEmail() {
    setModalOpen(false);
    setStep("email");
    setCode("");
    setMessage("");
    setInvalid(false);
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

      {step === "code" && !modalOpen && (
        <button className="beta-continue" type="button" onClick={() => setModalOpen(true)}>
          Enter verification code <ArrowRight size={15} />
        </button>
      )}
      {step === "done" && <div className="beta-success">You're in ✓</div>}
      <p
        id={`${id}-status`}
        className={`form-status ${invalid ? "form-error" : ""}`}
        aria-live="polite"
      >
        {step === "email" ? message : ""}
      </p>
      <p className="beta-seat-note">50 beta seats. Verified SaaS founders get picked first.</p>
      <p className="beta-offer">
        Every verified signup gets a free manual check of how ChatGPT, Perplexity, and Gemini answer
        5 buyer questions in your category.
      </p>
      <SeatMeter />
      <p className="privacy-note">No spam. We’ll email you when access is ready.</p>

      <DialogPrimitive.Root
        open={modalOpen}
        onOpenChange={(open) => !pending && setModalOpen(open)}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="beta-dialog-overlay" />
          <DialogPrimitive.Content
            className="beta-dialog"
            aria-describedby={`${id}-dialog-description`}
          >
            <DialogPrimitive.Close
              className="beta-dialog-close"
              aria-label="Close verification"
              disabled={pending}
            >
              <X size={18} />
            </DialogPrimitive.Close>
            {step === "code" ? (
              <>
                <div className="beta-dialog-icon">
                  <Mail size={23} aria-hidden="true" />
                </div>
                <span className="beta-dialog-eyebrow">ONE QUICK CHECK</span>
                <DialogPrimitive.Title className="beta-dialog-title">
                  Check your inbox.
                </DialogPrimitive.Title>
                <DialogPrimitive.Description
                  id={`${id}-dialog-description`}
                  className="beta-dialog-description"
                >
                  Enter the four-digit code we sent to <strong>{email}</strong>
                </DialogPrimitive.Description>
                <form
                  className="beta-dialog-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    void verifyCode(code);
                  }}
                >
                  <InputOTP
                    id={`${id}-code`}
                    maxLength={WAITLIST_CODE_LENGTH}
                    pattern={REGEXP_ONLY_DIGITS}
                    value={code}
                    onChange={(value) => {
                      setCode(value);
                      setMessage("");
                      setInvalid(false);
                    }}
                    onComplete={(value) => void verifyCode(value)}
                    autoFocus
                    disabled={pending}
                    aria-label="Four-digit verification code"
                    aria-invalid={invalid}
                    aria-describedby={`${id}-dialog-status`}
                    containerClassName="beta-otp-container"
                  >
                    <InputOTPGroup className="beta-otp-group">
                      {Array.from({ length: WAITLIST_CODE_LENGTH }, (_, index) => (
                        <InputOTPSlot className="beta-otp-slot" index={index} key={index} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                  <p
                    id={`${id}-dialog-status`}
                    className={`beta-dialog-status${invalid ? " is-error" : ""}`}
                    aria-live="polite"
                  >
                    {pending ? "Checking your code…" : message}
                  </p>
                  <Button
                    type="submit"
                    variant="betaDark"
                    className="beta-dialog-submit"
                    disabled={pending || code.length !== WAITLIST_CODE_LENGTH}
                  >
                    {pending ? "VERIFYING" : "VERIFY EMAIL"} <ArrowRight size={16} />
                  </Button>
                </form>
                <div className="beta-dialog-actions">
                  <button type="button" onClick={changeEmail} disabled={pending}>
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
            ) : (
              <div className="beta-dialog-done">
                <div className="beta-dialog-icon is-success">
                  <Check size={26} aria-hidden="true" />
                </div>
                <span className="beta-dialog-eyebrow">EMAIL VERIFIED</span>
                <DialogPrimitive.Title className="beta-dialog-title">
                  You’re in.
                </DialogPrimitive.Title>
                <DialogPrimitive.Description
                  id={`${id}-dialog-description`}
                  className="beta-dialog-description"
                >
                  You’re on the Blitsum waitlist. We’ll email you when access is ready.
                </DialogPrimitive.Description>
                <Button
                  type="button"
                  variant="betaDark"
                  className="beta-dialog-submit"
                  onClick={() => setModalOpen(false)}
                >
                  BACK TO SITE <ArrowRight size={16} />
                </Button>
              </div>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}
