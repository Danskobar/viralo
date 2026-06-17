# Viralo

AI Growth Operating System for Creators — landing page, auth, and dashboard MVP.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your keys:
   ```
   cp .env.example .env.local
   ```

3. Get your Supabase keys:
   - Go to supabase.com → your project → Project Settings → API
   - Copy the Project URL into `NEXT_PUBLIC_SUPABASE_URL`
   - Copy the anon public key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Copy the service_role key into `SUPABASE_SERVICE_ROLE_KEY`

4. Run the database schema:
   - Go to Supabase → SQL Editor → New query
   - Paste the contents of `supabase-schema.sql`
   - Click Run

5. Start the dev server:
   ```
   npm run dev
   ```

6. Open http://localhost:3000

## Deploying to Vercel

1. Push this folder to a GitHub repo
2. Go to vercel.com → Add New Project → import the repo
3. Add the same environment variables from `.env.local` into Vercel's
   Settings → Environment Variables
4. Deploy

## Pages included

- `/` — landing page
- `/signup` — create account
- `/login` — sign in
- `/dashboard` — main app dashboard (protected logically, not yet middleware-guarded)

## Next features to add

- Niche + brand kit setup flow
- AI script generator (OpenAI/Claude API)
- Voiceover generation (ElevenLabs)
- Video assembly pipeline
- YouTube/TikTok posting integration
- Stripe billing
