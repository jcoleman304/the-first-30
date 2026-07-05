import { useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/AppLayout'

/**
 * Placeholder Terms / Privacy. The real documents come from the attorney-review pack
 * and MUST be finalized by a licensed healthcare attorney before public launch (spec footer).
 */
export default function Legal() {
  const { doc } = useParams()
  const navigate = useNavigate()
  const isTerms = doc === 'terms'

  return (
    <AppLayout>
      <div className="mx-auto flex max-w-md flex-col gap-4 py-4">
        <button onClick={() => navigate(-1)} className="link self-start text-sm">
          ← Back
        </button>
        <h1 className="font-display text-2xl text-ink">
          {isTerms ? 'Terms of Service' : 'Privacy Policy'}
        </h1>

        <div className="rounded-card bg-gold/15 p-4 text-sm text-ink ring-1 ring-gold/40">
          Draft placeholder. The final {isTerms ? 'Terms' : 'Privacy Policy'} will be provided by
          a licensed healthcare attorney before public launch. This copy is not the binding
          agreement.
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-grey">
          <p>
            The First 30 is a peer support tool. It is not a substitute for medical treatment,
            professional counseling, or emergency services. In an emergency, call 911. For crisis
            support, call or text 988.
          </p>
          {isTerms ? (
            <>
              <p>
                You must be 18 or older to use this app. It does not provide medical advice,
                diagnosis, treatment, or crisis intervention.
              </p>
              <p>
                The app is a private, single-user experience. There is no community, messaging, or
                way for other people to see your entries.
              </p>
            </>
          ) : (
            <>
              <p>
                Your journal entries, evening inventory, and check-ins are private to your account.
                No other user can ever read them.
              </p>
              <p>
                Your recovery content is never sold, never shared with other users, and never used
                for advertising. You can delete your account and all your data at any time from
                Settings.
              </p>
              <p>Data is encrypted in transit and at rest.</p>
            </>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
