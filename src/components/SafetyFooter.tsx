import { CRISIS_988 } from '../content/crisisResources'

/**
 * Permanent safety footer. Rendered on EVERY screen via AppLayout. Spec §2 — non-negotiable.
 * Exact disclaimer copy is mandated by the spec; do not paraphrase.
 */
export default function SafetyFooter() {
  return (
    <footer
      role="contentinfo"
      className="sticky bottom-0 z-40 border-t border-blue-tint bg-white/95 px-4 py-2.5 backdrop-blur"
    >
      <p className="mx-auto max-w-md text-center text-[11px] leading-snug text-grey">
        The First 30 is a peer support tool and is not a substitute for medical treatment,
        professional counseling, or emergency services. In danger?{' '}
        <a href="tel:911" className="font-semibold text-emergency">
          Call 911
        </a>
        . Crisis support:{' '}
        <a href={CRISIS_988.tel} className="font-semibold text-blue-sky">
          call
        </a>{' '}
        or{' '}
        <a href={CRISIS_988.sms} className="font-semibold text-blue-sky">
          text 988
        </a>
        .
      </p>
    </footer>
  )
}
