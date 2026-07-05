import { CRISIS_911, CRISIS_988, CRISIS_SAMHSA } from '../content/crisisResources'

/**
 * Pinned crisis routing shown on EVERY screen of the emergency flow (spec §6).
 * All actions use the device's native dialer / SMS. The app never contacts anyone,
 * never monitors in real time, never dispatches help.
 */
export default function CrisisBar() {
  return (
    <div className="rounded-card border border-blue-tint bg-white p-3">
      <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wide text-grey">
        Always here for you
      </p>
      <div className="grid grid-cols-1 gap-2">
        <a
          href={CRISIS_911.tel}
          className="flex items-center justify-between rounded-lg bg-emergency/10 px-3 py-2 text-emergency"
        >
          <span className="text-sm font-semibold">In danger? Call 911</span>
          <span className="text-sm font-bold">911</span>
        </a>
        <div className="flex gap-2">
          <a
            href={CRISIS_988.tel}
            className="flex-1 rounded-lg bg-blue-tint px-3 py-2 text-center text-sm font-semibold text-blue-primary"
          >
            Call 988
          </a>
          <a
            href={CRISIS_988.sms}
            className="flex-1 rounded-lg bg-blue-tint px-3 py-2 text-center text-sm font-semibold text-blue-primary"
          >
            Text 988
          </a>
        </div>
        <a
          href={CRISIS_SAMHSA.tel}
          className="rounded-lg bg-blue-tint px-3 py-2 text-center text-sm font-semibold text-blue-primary"
        >
          SAMHSA Helpline · {CRISIS_SAMHSA.number}
        </a>
      </div>
    </div>
  )
}
