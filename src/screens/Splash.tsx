import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AppLayout from '../components/AppLayout'
import Wordmark from '../components/Wordmark'
import Loading from '../components/Loading'

export default function Splash() {
  const { session, loading } = useAuth()
  if (loading) return <Loading />
  // Already signed in → let the guards route to onboarding or home.
  if (session) return <Navigate to="/home" replace />

  return (
    <AppLayout>
      <div className="flex min-h-[80dvh] flex-col items-center justify-center gap-10 text-center">
        <div className="animate-fade-in">
          <Wordmark tagline size="lg" />
        </div>
        <p className="max-w-xs text-lg leading-relaxed text-grey">
          A companion for your first 30 days. A message a day, a place to reflect, and help
          within reach — a day at a time.
        </p>
        <div className="flex w-full max-w-xs flex-col gap-3">
          <Link to="/auth?mode=signup" className="btn-primary w-full">
            Get started
          </Link>
          <Link to="/auth?mode=login" className="btn-secondary w-full">
            I already have an account
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}
