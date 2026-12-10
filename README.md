# Bright Harbor Recognition

A staff recognition app for Bright Harbor Healthcare. It runs on Netlify with Next.js, uses Bright Harbor Staffing Supabase Auth for sign-in and the Awards Supabase project for recognition data, and sends recognition emails through Resend. The source is hosted in `rkaul732/BrightHarborAwards`.

## What it does

- Staff sign in with their existing Bright Harbor Staffing work email and password, without creating another password
- Directory entries require an `@brightharbor.org` email address
- Staff shout-outs, feed likes, comments, and comment likes
- Full-history feed search by shout-out text or the nominator's or recipient's name, with more results loaded in pages
- Point calculation based on the nominator's role and program relative to an employee recipient
- Admin-managed staff directory and personal dashboard
- Optional Resend email when someone receives a shout-out

Supervisors and directors can receive shout-outs, but earn zero points because the supplied point rules address employee recipients. Directors use the Admin tier when nominating an employee.

## Set up Supabase

1. Apply the recognition migrations, including `shared_staffing_auth`, to the `BrightHarborAwards` Supabase project. Its tables remain separate from the Staffing Auth project.
2. Staff must have an existing account in the Bright Harbor Staffing Supabase Auth project. The URL and public publishable key are set in `lib/staffing-auth-config.ts` and may be overridden with `NEXT_PUBLIC_STAFFING_SUPABASE_URL` and `NEXT_PUBLIC_STAFFING_SUPABASE_PUBLISHABLE_KEY`.
3. Copy `.env.example` to `.env.local` for local development. Set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY` for the Awards data project, plus `BOOTSTRAP_ADMIN_EMAIL`. The bootstrap address is the only person allowed to create the initial administrator profile.
4. Keep the secret key server-side. It must never be exposed with `NEXT_PUBLIC_`.

The database tables have row level security enabled and direct access from browser keys revoked. The Next.js proxy refreshes cookie sessions, `/` verifies the session before rendering, and `/login` is public. The API separately validates the Supabase access token and directory membership before using its server-only database credential.

## Set up Resend

Set `RESEND_API_KEY` and `RESEND_FROM` in Netlify for shout-out notifications. Resend is optional during local development; shout-outs still save if notification email is not configured or a send fails.

## Deploy to Netlify via GitHub

1. Push this folder to a GitHub repository.
2. Import that repository in Netlify. The build command is `npm run build`; `netlify.toml` sets Node 22.
3. Add all variables from `.env.example` in Netlify's environment settings. The public Supabase values are needed at build time; the secret and Resend values are server-only.
4. Sign in with `BOOTSTRAP_ADMIN_EMAIL` and its existing Bright Harbor Staffing password, then add staff emails, programs, and roles in **Manage directory**.

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
