import "@tanstack/react-start/server-only";

function getConfig() {
  const url = process.env["SUPABASE_URL"];
  const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];

  if (!url || !publishableKey) {
    throw new Error("The beta waitlist is not configured yet.");
  }
  return { url, publishableKey };
}

async function callWaitlist(action: "request" | "verify", email: string, code?: string) {
  const { url, publishableKey } = getConfig();
  let response: Response;
  try {
    response = await fetch(`${url}/functions/v1/beta-waitlist`, {
      method: "POST",
      headers: { apikey: publishableKey, "Content-Type": "application/json" },
      body: JSON.stringify({ action, email, code }),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Waitlist function could not be reached:", error);
    throw new Error("The waitlist is temporarily unavailable. Please try again.");
  }

  if (response.ok) return;
  if (response.status === 429) {
    throw new Error("Please wait before requesting another code.");
  }
  if (action === "verify" && response.status === 400) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error ?? "That code is incorrect or has expired.");
  }
  console.error(`Waitlist ${action} failed with ${response.status}`);
  throw new Error("The waitlist is temporarily unavailable. Please try again.");
}

export async function sendWaitlistCode(email: string) {
  await callWaitlist("request", email);
}

export async function confirmWaitlistCode(email: string, code: string) {
  await callWaitlist("verify", email, code);
}

export async function readVerifiedWaitlistCount() {
  const { url, publishableKey } = getConfig();
  const response = await fetch(`${url}/functions/v1/beta-waitlist`, {
    method: "GET",
    headers: { apikey: publishableKey },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("The waitlist count is temporarily unavailable.");
  const result: unknown = await response.json();
  if (
    !result ||
    typeof result !== "object" ||
    !("count" in result) ||
    typeof result.count !== "number" ||
    !Number.isSafeInteger(result.count) ||
    result.count < 0
  ) {
    throw new Error("The waitlist count is temporarily unavailable.");
  }
  return result.count;
}
