import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useProfile } from '../hooks/useProfile'
import Loading from './Loading'

/** Requires an authenticated session. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth()
  const location = useLocation()
  if (loading) return <Loading />
  if (!session) return <Navigate to="/auth" replace state={{ from: location.pathname }} />
  return <>{children}</>
}

/**
 * Requires a completed onboarding gate: a profile row with age_confirmed,
 * terms_accepted_at, and a clean_date. Otherwise routes to onboarding. Spec §2/§3.
 */
export function RequireOnboarded({ children }: { children: ReactNode }) {
  const { session, loading: authLoading } = useAuth()
  const { data: profile, isLoading } = useProfile()

  if (authLoading || isLoading) return <Loading />
  if (!session) return <Navigate to="/auth" replace />

  const onboarded =
    profile?.age_confirmed && profile?.terms_accepted_at && profile?.clean_date
  if (!onboarded) return <Navigate to="/onboarding" replace />

  return <>{children}</>
}
