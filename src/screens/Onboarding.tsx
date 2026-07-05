import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import Wordmark from '../components/Wordmark'
import { useUpdateProfile } from '../hooks/useProfile'
import { todayISO } from '../lib/cleanDays'

type Step = 'consent' | 'cleandate' | 'story'

export default function Onboarding() {
  const navigate = useNavigate()
  const updateProfile = useUpdateProfile()

  const [step, setStep] = useState<Step>('consent')
  const [age, setAge] = useState(false)
  const [terms, setTerms] = useState(false)
  const [cleanDate, setCleanDate] = useState(todayISO())
  const [error, setError] = useState<string | null>(null)

  // Step A — 18+ and ToS/Privacy acceptance. BLOCKING (spec §2).
  const canConsent = age && terms

  const acceptConsent = async () => {
    setError(null)
    if (!canConsent) return
    try {
      await updateProfile.mutateAsync({
        age_confirmed: true,
        terms_accepted_at: new Date().toISOString(),
      })
      setStep('cleandate')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save. Try again.')
    }
  }

  const saveCleanDate = async () => {
    setError(null)
    if (cleanDate > todayISO()) {
      setError('Your clean date cannot be in the future. Pick today or earlier.')
      return
    }
    try {
      await updateProfile.mutateAsync({ clean_date: cleanDate })
      setStep('story')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save. Try again.')
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto flex min-h-[75dvh] max-w-sm flex-col gap-6 py-4">
        <Wordmark />

        {step === 'consent' && (
          <section className="flex flex-col gap-5">
            <div>
              <h1 className="font-display text-2xl text-ink">Before we begin</h1>
              <p className="mt-2 text-grey">
                The First 30 is peer support — not medical treatment, not a crisis service, not
                a substitute for a sponsor, therapist, or program.
              </p>
            </div>

            <label className="flex items-start gap-3 rounded-card bg-blue-tint p-4">
              <input
                type="checkbox"
                checked={age}
                onChange={(e) => setAge(e.target.checked)}
                className="mt-1 h-5 w-5 accent-blue-primary"
              />
              <span className="text-sm text-ink">I confirm that I am 18 years of age or older.</span>
            </label>

            <label className="flex items-start gap-3 rounded-card bg-blue-tint p-4">
              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                className="mt-1 h-5 w-5 accent-blue-primary"
              />
              <span className="text-sm text-ink">
                I have read and accept the{' '}
                <Link to="/legal/terms" className="link">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/legal/privacy" className="link">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {error && <p className="text-sm font-medium text-emergency">{error}</p>}

            <button
              onClick={acceptConsent}
              disabled={!canConsent || updateProfile.isPending}
              className="btn-primary"
            >
              Continue
            </button>
          </section>
        )}

        {step === 'cleandate' && (
          <section className="flex flex-col gap-5">
            <div>
              <h1 className="font-display text-2xl text-ink">When did you start?</h1>
              <p className="mt-2 text-grey">
                Your clean date sets your counter. If today is day one, that&rsquo;s a good place
                to begin. You can change this later.
              </p>
            </div>

            <label className="text-sm font-medium text-ink">
              Clean date
              <input
                type="date"
                value={cleanDate}
                max={todayISO()}
                onChange={(e) => setCleanDate(e.target.value)}
                className="field mt-1"
              />
            </label>

            {error && <p className="text-sm font-medium text-emergency">{error}</p>}

            <button
              onClick={saveCleanDate}
              disabled={updateProfile.isPending}
              className="btn-primary"
            >
              Continue
            </button>
          </section>
        )}

        {step === 'story' && (
          <section className="flex flex-col gap-5">
            <div>
              <h1 className="font-display text-2xl text-ink">One more thing</h1>
              <p className="mt-2 text-grey">
                When you&rsquo;re ready — no rush — you can hear my story. Thirty-four years, and
                it started right where you are. It&rsquo;s here whenever you want it.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button onClick={() => navigate('/story')} className="btn-secondary">
                Hear the story now
              </button>
              <button onClick={() => navigate('/home')} className="btn-primary">
                Take me to day one
              </button>
            </div>
          </section>
        )}
      </div>
    </AppLayout>
  )
}
