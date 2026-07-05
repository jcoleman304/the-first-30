# The First 30

A peer-support recovery companion for the first 30 days of sobriety. Mobile-first
responsive web app (React + TypeScript + Tailwind + Supabase).

> The First 30 is a peer support tool and is **not** a substitute for medical treatment,
> professional counseling, or emergency services. In danger? Call 911. Crisis support:
> call or text 988.

## What it does

A structured 30-day daily program built around short audio messages, plus a private
journal, a computed clean-day counter, a nightly evening inventory, milestone moments at
days 7/14/21/30, an opt-in long-form founder story, and an always-available emergency
support flow. It is peer support only — no medical content, and **no user-to-user surface
of any kind** (no feed, comments, chat, or messaging), by design.

## Stack

- **Frontend:** React + TypeScript + Vite + Tailwind CSS
- **Backend:** Supabase — Postgres, Auth (email), Storage (audio), Row Level Security
- **Server state:** TanStack React Query
- **Routing:** React Router

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a Supabase project, then run the schema and seed:
   - In the Supabase SQL editor, run `supabase/migrations/0001_init.sql`.
   - Then run `supabase/seed.sql` (30 program days + emergency/milestone/story placeholders).
   - This also creates a public `audio` Storage bucket.

3. Configure environment:
   ```bash
   cp .env.example .env
   # fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY from Supabase → Project Settings → API
   ```

4. Run:
   ```bash
   npm run dev
   ```

## Audio

Real audio (Karen's daily messages, milestones, emergency clips, the ~25-min story) is
recorded separately. To wire it:

1. Upload files to the `audio` bucket, e.g. `program/day-01.mp3`, `emergency/immediate.mp3`.
2. Set each row's `audio_path` to its storage key (e.g. `update program_content set
   audio_path = 'program/day-01.mp3' where day_number = 1;`).

Until then, `audio_path` is `null` and the player shows a graceful "audio on its way"
state, so every flow is testable end to end.

## Account deletion

`Settings → Delete account & data` deletes the user's table rows client-side, then calls
the `delete-account` edge function to remove the auth user (which cascades). Deploy it:

```bash
supabase functions deploy delete-account
```

## Safety invariants (non-negotiable — see the build spec, §2)

- Permanent safety footer on **every** screen (`SafetyFooter`, mounted in `AppLayout`).
- **No user-to-user surface anywhere.** No table stores posts/comments/messages/connections.
- No medical advice, medication, dosing, withdrawal, or substance/interaction content.
- Crisis routing (911 / 988 / SAMHSA 1-800-662-4357) is always reachable and always
  external, via the device's native dialer/SMS. The app never contacts anyone, never
  monitors in real time, never dispatches help.
- 18+ and ToS/Privacy acceptance gate blocks all core features until accepted.
- RLS on every user-data table, enforcing `auth.uid() = user_id`.
- Crisis-interaction content is never stored or analyzed; only a content-free "flow opened"
  date is kept (client-side) to offer the next-morning check-in.

## Not in this MVP (by design)

Community/feed/comments, sponsor DMs or any messaging, live coaching, in-app meeting data,
family companion mode, admin dashboards, midday reset. See spec §3.

## Before public launch

The Terms and Privacy Policy in `src/screens/Legal.tsx` are placeholders. The real legal
documents must be finalized by a licensed healthcare attorney, and a beta must clear Day 7
retention, before this ships publicly.
