import "@tanstack/react-start/server-only";

import { createClient } from "@supabase/supabase-js";

function getConfig() {
  const url = process.env["SUPABASE_URL"];
  const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];

  if (!url || !publishableKey) {
    throw new Error("The beta waitlist is not configured yet.");
  }

  return { url, publishableKey };
}

function authClient() {
  const { url, publishableKey } = getConfig();
  return createClient(url, publishableKey, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
}

export async function sendWaitlistCode(email: string) {
  const { error } = await authClient().auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true },
  });

  if (error) {
    console.error("Waitlist code request failed:", error);
    throw new Error(
      error.status === 429
        ? "Please wait a minute before requesting another code."
        : "We couldn't send a code right now. Please try again.",
    );
  }
}

export async function confirmWaitlistCode(email: string, code: string) {
  const { data, error } = await authClient().auth.verifyOtp({
    email,
    token: code,
    type: "email",
  });

  if (error || !data.user?.id || !data.user.email || !data.session?.access_token) {
    throw new Error("That code is incorrect or has expired. Please try again.");
  }

  const { url, publishableKey } = getConfig();
  const verifiedClient = createClient(url, publishableKey, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    global: { headers: { Authorization: `Bearer ${data.session.access_token}` } },
  });

  const { error: saveError } = await verifiedClient.from("waitlist").insert({
    id: data.user.id,
    email: data.user.email.toLowerCase(),
  });

  if (saveError && saveError.code !== "23505") {
    console.error("Waitlist save failed:", saveError);
    throw new Error(
      "Your email was verified, but we couldn't save your spot. Please request a new code.",
    );
  }
}
