import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const emailSchema = z.string().trim().toLowerCase().max(254).pipe(z.email());

export const requestWaitlistCode = createServerFn({ method: "POST" })
  .validator(z.object({ email: emailSchema }))
  .handler(async ({ data }) => {
    const { sendWaitlistCode } = await import("./waitlist.server");
    await sendWaitlistCode(data.email);
    return { ok: true };
  });

export const verifyWaitlistCode = createServerFn({ method: "POST" })
  .validator(z.object({ email: emailSchema, code: z.string().regex(/^\d{4}$/) }))
  .handler(async ({ data }) => {
    const { confirmWaitlistCode } = await import("./waitlist.server");
    await confirmWaitlistCode(data.email, data.code);
    return { ok: true };
  });

export const getVerifiedWaitlistCount = createServerFn({ method: "GET" }).handler(async () => {
  const { readVerifiedWaitlistCount } = await import("./waitlist.server");
  return { count: await readVerifiedWaitlistCount() };
});
