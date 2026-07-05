import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { supabase, isConfigured } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import AppLayout from '../components/AppLayout'
import Wordmark from '../components/Wordmark'

export default function Auth() {
  const { session } = useAuth()
  const [params] = useSearchParams()
  const [mode, setMode] = useState<'login' | 'signup'>(
    params.get('mode') === 'signup' ? 'signup' : 'login',
  )
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  if (session) return <Navigate to="/home" replace />

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    if (!isConfigured) {
      setError('The app is not connected to its backend yet. Add your Supabase keys to .env.')
      return
    }
    setBusy(true)
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        // If email confirmation is on, there is no session yet.
        const { data } = await supabase.auth.getSession()
        if (!data.session) {
          setNotice('Check your email to confirm your account, then come back and log in.')
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto flex min-h-[70dvh] max-w-sm flex-col justify-center gap-8">
        <Wordmark tagline />

        <div className="flex rounded-card bg-blue-tint p-1 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-[10px] py-2 transition ${
              mode === 'login' ? 'bg-white text-blue-primary shadow-sm' : 'text-grey'
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 rounded-[10px] py-2 transition ${
              mode === 'signup' ? 'bg-white text-blue-primary shadow-sm' : 'text-grey'
            }`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="text-sm font-medium text-ink">
            Email
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field mt-1"
              placeholder="you@email.com"
            />
          </label>
          <label className="text-sm font-medium text-ink">
            Password
            <input
              type="password"
              required
              minLength={8}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field mt-1"
              placeholder="At least 8 characters"
            />
          </label>

          {error && <p className="text-sm font-medium text-emergency">{error}</p>}
          {notice && <p className="text-sm font-medium text-blue-primary">{notice}</p>}

          <button type="submit" disabled={busy} className="btn-primary mt-2">
            {busy ? 'One moment…' : mode === 'signup' ? 'Create account' : 'Log in'}
          </button>
        </form>

        <p className="text-center text-xs text-grey">
          By continuing you agree to our{' '}
          <Link to="/legal/terms" className="link">
            Terms
          </Link>{' '}
          and{' '}
          <Link to="/legal/privacy" className="link">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </AppLayout>
  )
}
