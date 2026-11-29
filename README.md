# Blitsum

Blitsum is a landing page for an SEO and AI-search visibility agent. Product previews are illustrative; beta waitlist signup uses Supabase Auth and a private Supabase table.

## Development

```sh
npm install
npm run dev
```

Run `npm run build` for a production build and `npm test` for the test suite.

## Beta waitlist setup

1. Create a Supabase project. In its SQL Editor, run [`supabase/waitlist.sql`](supabase/waitlist.sql). This creates a private waitlist table. Its access policy permits only a verified account to add its own email address.
2. In Supabase Authentication, keep the Email provider and **Confirm email** enabled. Paste [`emails/beta-code.html`](emails/beta-code.html) into both the **Confirm signup** and **Magic link / OTP** email templates. Both must include `{{ .Token }}` so new and returning addresses receive a code.
3. Create a Resend account, verify a sending domain, and create an API key. In Supabase Authentication → SMTP Settings, enable custom SMTP with host `smtp.resend.com`, port `465`, username `resend`, password set to the Resend API key, and a From address on your verified domain. Resend sends the Supabase verification emails; no Resend key belongs in this repository or Vercel environment variables.
4. Copy `.env.example` to `.env.local` for local development. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` from the Supabase project settings. Add the same two variables to Vercel project settings for Production and Preview. The application does not need a Supabase secret key.
5. Start the app with `npm run dev` and complete a signup using a real inbox. Confirm that the email arrives, the six-digit code succeeds, and one row appears in `public.waitlist`. Test requesting a second code and rejoining with the same email.

The form records a verified waitlist entry, not a reserved beta seat. Supabase Auth limits code requests and expiry; review its email rate limits before launch. Keep the Resend domain and SMTP configuration active for delivery.
