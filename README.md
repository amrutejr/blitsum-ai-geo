# Blitsum

Blitsum is a landing page for an SEO and AI-search visibility agent. Product previews are illustrative; beta waitlist signup uses a four-digit email code, a Supabase Edge Function, and a private Supabase table.

## Development

```sh
npm install
npm run dev
```

Run `npm run build` for a production build and `npm test` for the test suite.

## Beta waitlist setup

1. Create a Supabase project. Run [`supabase/waitlist.sql`](supabase/waitlist.sql), then [`supabase/waitlist-four-digit.sql`](supabase/waitlist-four-digit.sql), then [`supabase/waitlist-rate-history.sql`](supabase/waitlist-rate-history.sql). These migrations preserve existing signups and add private code challenges with send and verification limits.
2. Deploy [`supabase/functions/beta-waitlist/index.ts`](supabase/functions/beta-waitlist/index.ts) as a Supabase Edge Function named `beta-waitlist`, with JWT verification disabled for anonymous beta signup. The function validates requests and uses the automatically supplied `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` inside Supabase only.
3. Verify `verify.blitsum.com` in Resend. Create a sending-only API key restricted to that domain and save it as the `RESEND_API_KEY` Edge Function secret in Supabase. The key must not be added to this repository or Vercel.
4. Copy `.env.example` to `.env.local` for local development. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` from Supabase project settings. Add those same values to Vercel Production and Preview environments. The site server calls the Edge Function; the browser never receives a secret key.
5. Start the app with `npm run dev` and complete a signup using a real inbox. Confirm the four-digit code arrives, the popup shows “You’re in” only after verification, and one row appears in `public.waitlist`.

The form records a verified waitlist entry, not a reserved beta seat. Codes expire after 10 minutes, allow five verification attempts, and can be sent at most once per minute and five times per hour to an address. The function also caps total sends at 200 per hour.
