// Public beta signup endpoint. The secret service key never leaves this function.
const supabaseUrl = Deno.env.get("SUPABASE_URL");
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const resendKey = Deno.env.get("RESEND_API_KEY");
const encoder = new TextEncoder();

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function fourDigitCode() {
  const numbers = new Uint16Array(1);
  do {
    crypto.getRandomValues(numbers);
  } while (numbers[0] >= 60000);
  return String(numbers[0] % 10000).padStart(4, "0");
}

async function codeHash(email: string, code: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(serviceKey!),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(`${email}:${code}`));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

async function callDatabase(functionName: string, email: string, hash: string): Promise<string> {
  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/${functionName}`, {
    method: "POST",
    headers: {
      apikey: serviceKey!,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ p_email: email, p_code_hash: hash }),
  });
  if (!response.ok) {
    console.error(`Waitlist database call ${functionName} failed with ${response.status}`);
    throw new Error("database_unavailable");
  }
  return response.json();
}

async function verifiedSignupCount() {
  const response = await fetch(`${supabaseUrl}/rest/v1/waitlist?select=id&limit=1`, {
    method: "HEAD",
    headers: {
      apikey: serviceKey!,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: "count=exact",
    },
  });
  const match = response.headers.get("content-range")?.match(/\/(\d+)$/);
  if (!response.ok || !match) throw new Error("count_unavailable");
  return Number(match[1]);
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char]!,
  );
}

async function sendEmail(email: string, code: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Blitsum <no-reply@verify.blitsum.com>",
      to: [email],
      subject: "Your Blitsum verification code",
      text: `Your Blitsum code is ${code}. Enter it on the signup page within 10 minutes. If you didn't request this, you can ignore this email.`,
      html: `<!doctype html><html lang="en"><body style="margin:0;padding:32px 16px;background:#080a0d;color:#f4f4f5;font-family:Arial,sans-serif"><div style="max-width:480px;margin:auto;padding:32px;background:#111418;border:1px solid #252a30;border-radius:20px"><p style="font-size:22px;font-weight:700">blitsum.</p><h1 style="font-size:28px">Verify your email</h1><p style="color:#a6abb2;line-height:1.6">Enter this code on the Blitsum beta signup page within 10 minutes.</p><p style="padding:18px;background:#1a1714;color:#ffc77d;font-size:32px;font-weight:700;letter-spacing:.2em;text-align:center;border-radius:12px">${escapeHtml(code)}</p><p style="color:#777e87;font-size:12px;line-height:1.6">If you didn’t request this code, you can ignore this email. Joining the waitlist does not reserve a beta seat.</p></div></body></html>`,
    }),
  });
  if (!response.ok) {
    console.error(`Resend rejected a beta code email with ${response.status}`);
    throw new Error("email_unavailable");
  }
}

Deno.serve(async (request) => {
  if (request.method === "GET") {
    if (!supabaseUrl || !serviceKey) return json({ error: "Waitlist is not configured" }, 503);
    try {
      return json({ count: await verifiedSignupCount() });
    } catch {
      return json({ error: "Waitlist count is temporarily unavailable" }, 503);
    }
  }
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (Number(request.headers.get("content-length") ?? 0) > 2048)
    return json({ error: "Invalid request" }, 413);
  if (!supabaseUrl || !serviceKey || !resendKey)
    return json({ error: "Waitlist is not configured" }, 503);

  let input: { action?: unknown; email?: unknown; code?: unknown };
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json({ error: "Invalid request" }, 400);
    }
    input = parsed;
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Invalid email address" }, 400);
  }

  try {
    if (input.action === "request") {
      const code = fourDigitCode();
      const hash = await codeHash(email, code);
      const result = await callDatabase("begin_waitlist_code", email, hash);
      if (result !== "ok")
        return json({ error: "Please wait before requesting another code" }, 429);
      await sendEmail(email, code);
      return json({ ok: true });
    }
    if (input.action === "verify" && typeof input.code === "string" && /^\d{4}$/.test(input.code)) {
      const hash = await codeHash(email, input.code);
      const result = await callDatabase("finish_waitlist_code", email, hash);
      if (result === "ok") return json({ ok: true });
      return json(
        {
          error:
            result === "locked"
              ? "Too many attempts. Request a new code."
              : "That code is incorrect or has expired.",
        },
        400,
      );
    }
    return json({ error: "Invalid request" }, 400);
  } catch (error) {
    console.error(
      "Beta waitlist request failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return json({ error: "The waitlist is temporarily unavailable. Please try again." }, 503);
  }
});
