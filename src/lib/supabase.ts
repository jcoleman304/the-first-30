import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  // Fail loudly in dev; the app cannot function without a backend.
  // eslint-disable-next-line no-console
  console.error(
    'Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY. Copy .env.example to .env and fill it in.',
  )
}

// supabase-js throws on an empty URL, so fall back to a harmless local placeholder when
// unconfigured. `isConfigured` stays false and the UI surfaces a clear "connect backend" message.
export const supabase = createClient<Database>(url || 'http://localhost:54321', anonKey || 'public-anon-placeholder', {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
})

export const isConfigured = Boolean(url && anonKey)
