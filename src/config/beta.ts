export const BETA_TOTAL_SEATS = 50;
export const BETA_CTA_LABEL = "JOIN BETA";
export const WAITLIST_CODE_LENGTH = 4;
export const GMAIL_DESCRIPTION =
  "Handles outreach and newsletter delivery from your own inbox, in your voice.";
export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
