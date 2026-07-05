// Supabase Edge Function: delete-account
// Deletes the calling user's auth record (which cascades to all their rows via the
// ON DELETE CASCADE foreign keys). The client already deletes its own table rows first;
// this finishes the job by removing the auth.users entry, which requires the service role.
//
// Deploy: supabase functions deploy delete-account --no-verify-jwt=false
//
// Env (set in Supabase dashboard → Edge Functions → secrets):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

import { createClient } from 'jsr:@supabase/supabase-js@2'

Deno.serve(async (req) => {
  try {
    const authHeader = req.headers.get('Authorization') ?? ''
    const jwt = authHeader.replace('Bearer ', '')
    if (!jwt) return json({ error: 'Not authenticated' }, 401)

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    // Identify the caller from their JWT.
    const { data: userData, error: userErr } = await admin.auth.getUser(jwt)
    if (userErr || !userData.user) return json({ error: 'Invalid session' }, 401)

    const uid = userData.user.id

    // Cascades to profiles, journal_entries, evening_inventory, daily_progress.
    const { error } = await admin.auth.admin.deleteUser(uid)
    if (error) return json({ error: error.message }, 500)

    return json({ ok: true }, 200)
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : 'Unknown error' }, 500)
  }
})

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}
